from fastapi import APIRouter, Depends, HTTPException, status, Query
from fastapi.responses import FileResponse
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional, List, Dict, Any
import os
from datetime import datetime, timedelta
from pathlib import Path
from database import get_session

# Импортируем репозитории
from repositories.tariff_repository import TariffRepository
from repositories.subscription_repository import SubscriptionRepository
from repositories.listener_repository import ListenerRepository
from repositories.singer_repository import SingerRepository
from repositories.admin_repository import AdminRepository
from repositories.song_repository import SongRepository
from repositories.album_repository import AlbumRepository
from repositories.listening_history_repository import ListeningHistoryRepository
from repositories.song_rating_repository import SongRatingRepository

# Импортируем PDF репортер
from services.pdf_reporter_v2 import PDFReporterV2

router = APIRouter(
    prefix="/reports/v2",
    tags=["reports-v2"]
)

# Создание директории для PDF отчетов
REPORTS_DIR = Path("reports")
REPORTS_DIR.mkdir(exist_ok=True)


class PDFReportGenerator:
    """Класс для генерации PDF отчетов"""
    
    @staticmethod
    def prepare_admin_data(admin, tariffs, subscriptions, listeners, singers, admins_list):
        """Подготовка данных для администраторского отчета в PDF"""
        # Подготовка данных тарифов
        tariffs_data = []
        for tariff in tariffs:
            tariff_subs = [s for s in subscriptions if s.tariff_id == tariff.id]
            sub_count = len(tariff_subs)
            total_income = tariff.price * sub_count
            
            tariffs_data.append({
                'tariff_name': tariff.tariff_name,
                'price': tariff.price,
                'subscription_count': sub_count,
                'total_income': total_income
            })
        
        # Подготовка данных подписок
        subscriptions_data = []
        for sub in subscriptions:
            is_active = sub.end_date and sub.end_date > datetime.utcnow()
            subscriptions_data.append({
                'id': sub.id,
                'start_date': sub.start_date.isoformat() if sub.start_date else None,
                'end_date': sub.end_date.isoformat() if sub.end_date else None,
                'is_active': is_active,
                'tariff_id': sub.tariff_id,
                'user_id': sub.listener_id
            })
        
        # Подготовка данных пользователей
        users_data = []
        for listener in listeners:
            users_data.append({
                'user_name': listener.user_name,
                'email': listener.email,
                'user_type': 'listener',
                'created_at': listener.created_at.isoformat() if listener.created_at else None,
                'subscription': listener.subscription.id if listener.subscription else None
            })
        
        for singer in singers:
            users_data.append({
                'user_name': singer.stage_name,
                'email': singer.email,
                'user_type': 'singer',
                'created_at': singer.created_at.isoformat() if singer.created_at else None,
                'subscription': None
            })
        
        for admin_user in admins_list:
            users_data.append({
                'user_name': admin_user.user_name,
                'email': admin_user.email,
                'user_type': 'admin',
                'created_at': admin_user.created_at.isoformat() if admin_user.created_at else None,
                'subscription': None
            })
        
        return tariffs_data, subscriptions_data, users_data
    
    @staticmethod
    async def prepare_singer_data(singer, albums, songs, include_stats=False, session=None):
        """Подготовка данных для отчета исполнителя в PDF"""
        # Данные исполнителя
        singer_data = {
            'stage_name': singer.stage_name,
            'user_name': singer.user_name,
            'email': singer.email,
            'created_at': singer.created_at.strftime("%Y-%m-%d"),
            'id': singer.id
        }
        
        # Данные альбомов
        albums_data = []
        for album in albums:
            albums_data.append({
                'id': album.id,
                'album_name': album.album_name,
                'number_of_tracks': album.number_of_tracks,
                'date_release': album.date_release.strftime("%Y-%m-%d") if album.date_release else None,
                'image_url': album.image_url if hasattr(album, 'image_url') else None
            })
        
        # Данные песен
        songs_data = []
        for song in songs:
            genre_name = song.genre.genre_name if song.genre else "Unknown"
            language_name = song.language.language_name if song.language else "Unknown"
            
            songs_data.append({
                'id': song.id,
                'song_name': song.song_name,
                'song_length': song.song_length,
                'genre_name': genre_name,
                'language_name': language_name,
                'album_id': song.album_id
            })
        
        # Статистика прослушиваний (если нужно)
        listening_stats = []
        if include_stats and session and songs:
            try:
                rating_repo = SongRatingRepository(session)
                for song in songs[:10]:  # Топ 10 песен
                    avg_rating = await rating_repo.get_song_avg_rating(song.id)
                    if avg_rating:
                        listening_stats.append({
                            'song_id': song.id,
                            'play_count': 0,
                            'avg_rating': avg_rating
                        })
                    else:
                        listening_stats.append({
                            'song_id': song.id,
                            'play_count': 0,
                            'avg_rating': 0
                        })
            except Exception as e:
                print(f"Error getting song ratings: {e}")
        
        return singer_data, albums_data, songs_data, listening_stats
    
    @staticmethod
    def prepare_user_data(user, subscription, history_data, days_back):
        """Подготовка данных для отчета пользователя в PDF"""
        # Данные пользователя
        user_data = {
            'user_name': user.user_name,
            'email': user.email,
            'created_at': user.created_at.strftime("%Y-%m-%d")
        }
        
        # Данные подписки
        subscription_data = None
        if user.subscription:
            sub = user.subscription
            subscription_data = {
                'tariff_name': sub.tariff.tariff_name if sub.tariff else "Unknown",
                'price': sub.tariff.price if sub.tariff else 0,
                'is_active': sub.end_date and sub.end_date > datetime.utcnow(),
                'start_date': sub.start_date.strftime("%Y-%m-%d") if sub.start_date else None,
                'end_date': sub.end_date.strftime("%Y-%m-%d") if sub.end_date else None
            }
        
        # История прослушиваний
        listening_history = []
        favorite_genres_counter = {}
        
        for history in history_data:
            if history.song:
                song_name = history.song.song_name if history.song else "Unknown"
                artist = history.song.singers[0].stage_name if history.song and history.song.singers else "Unknown"
                genre = history.song.genre.genre_name if history.song and history.song.genre else "Unknown"
                
                listening_history.append({
                    'song_name': song_name,
                    'artist_name': artist,
                    'genre_name': genre,
                    'listen_date': history.listen_date.strftime("%Y-%m-%d %H:%M"),
                    'song_id': history.song_id
                })
                
                # Подсчет любимых жанров
                if history.song and history.song.genre:
                    genre_name = history.song.genre.genre_name
                    favorite_genres_counter[genre_name] = favorite_genres_counter.get(genre_name, 0) + 1
        
        # Любимые жанры
        favorite_genres = []
        for genre, count in sorted(favorite_genres_counter.items(), key=lambda x: x[1], reverse=True)[:5]:
            favorite_genres.append({
                'genre_name': genre,
                'play_count': count
            })
        
        # Рекомендации
        recommendations = []
        if favorite_genres_counter:
            top_genre, top_count = max(favorite_genres_counter.items(), key=lambda x: x[1])
            recommendations.append({
                'song_name': "Новые релизы",
                'artist_name': f"в жанре {top_genre}",
                'reason': f"Вы слушаете {top_genre} чаще всего ({top_count} раз)"
            })
        
        return user_data, subscription_data, listening_history, favorite_genres, recommendations


# =================== PDF ОТЧЕТЫ (основные эндпоинты) ===================

@router.get("/admin/{admin_id}", response_model=Dict)
async def generate_admin_report(
    admin_id: int,
    session: AsyncSession = Depends(get_session)
):
    """Generate administrator report in PDF format"""
    try:
        # Check if user is administrator
        admin_repo = AdminRepository(session)
        admin = await admin_repo.get_by_id(admin_id)
        
        if not admin or admin.user_type != 'admin':
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied. Administrator privileges required"
            )
        
        # Collect data for report
        tariff_repo = TariffRepository(session)
        subscription_repo = SubscriptionRepository(session)
        listener_repo = ListenerRepository(session)
        singer_repo = SingerRepository(session)
        admin_repo_instance = AdminRepository(session)
        
        # Get all data
        tariffs = await tariff_repo.get_all()
        subscriptions = await subscription_repo.get_all()
        listeners = await listener_repo.get_all()
        singers = await singer_repo.get_all()
        admins_list = await admin_repo_instance.get_all()
        
        # Prepare data for PDF
        tariffs_data, subscriptions_data, users_data = PDFReportGenerator.prepare_admin_data(
            admin, tariffs, subscriptions, listeners, singers, admins_list
        )
        
        # Generate PDF report
        pdf_reporter = PDFReporterV2()
        pdf_path = pdf_reporter.generate_admin_report(
            tariffs_data=tariffs_data,
            subscriptions_data=subscriptions_data,
            users_data=users_data,
            admin_name=admin.user_name,
            admin_id=admin_id
        )
        
        pdf_filename = os.path.basename(pdf_path)
        
        return {
            "message": "Administrator PDF report generated successfully",
            "report_path": str(pdf_path),
            "file_name": pdf_filename,
            "download_url": f"/reports/v2/download/{pdf_filename}",
            "admin": admin.user_name,
            "format": "pdf",
            "size_bytes": os.path.getsize(pdf_path)
        }
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating administrator PDF report: {str(e)}"
        )


@router.get("/singer/{singer_id}", response_model=Dict)
async def generate_singer_report(
    singer_id: int,
    include_stats: bool = Query(False, description="Include listening statistics"),
    session: AsyncSession = Depends(get_session)
):
    """Generate singer/artist report in PDF format"""
    try:
        singer_repo = SingerRepository(session)
        singer = await singer_repo.get_by_id(singer_id)
        
        if not singer or singer.user_type != 'singer':
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied. Artist privileges required"
            )
        
        # Artist's albums
        album_repo = AlbumRepository(session)
        albums = await album_repo.get_by_singer(singer_id)
        
        # Artist's songs
        song_repo = SongRepository(session)
        songs = await song_repo.get_by_singer(singer_id)
        
        # Prepare data for PDF
        singer_data, albums_data, songs_data, listening_stats = await PDFReportGenerator.prepare_singer_data(
            singer, albums, songs, include_stats, session
        )
        
        # Generate PDF report
        pdf_reporter = PDFReporterV2()
        pdf_path = pdf_reporter.generate_singer_report(
            singer_data=singer_data,
            songs_data=songs_data,
            albums_data=albums_data,
            listening_stats=listening_stats,
            singer_id=singer_id
        )
        
        pdf_filename = os.path.basename(pdf_path)
        
        return {
            "message": "Artist PDF report generated successfully",
            "report_path": str(pdf_path),
            "file_name": pdf_filename,
            "download_url": f"/reports/v2/download/{pdf_filename}",
            "singer": singer.stage_name,
            "albums_count": len(albums),
            "songs_count": len(songs),
            "format": "pdf"
        }
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating artist PDF report: {str(e)}"
        )


@router.get("/user/{user_id}", response_model=Dict)
async def generate_user_report(
    user_id: int,
    days_back: int = Query(30, ge=1, le=365, description="Number of days to analyze"),
    session: AsyncSession = Depends(get_session)
):
    """Generate user/listener report in PDF format"""
    try:
        listener_repo = ListenerRepository(session)
        user = await listener_repo.get_by_id(user_id)
        
        if not user or user.user_type != 'listener':
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied. Listener privileges required"
            )
        
        # Subscription data
        subscription = user.subscription
        
        # Get listening history
        history_repo = ListeningHistoryRepository(session)
        history_data = await history_repo.get_by_listener(user_id, days_back)
        
        # Prepare data for PDF
        user_data, subscription_data, listening_history, favorite_genres, recommendations = PDFReportGenerator.prepare_user_data(
            user, subscription, history_data, days_back
        )
        
        # Generate PDF report
        pdf_reporter = PDFReporterV2()
        pdf_path = pdf_reporter.generate_user_report(
            user_data=user_data,
            subscription_data=subscription_data,
            listening_history=listening_history,
            favorite_genres=favorite_genres,
            recommendations=recommendations,
            user_id=user_id
        )
        
        pdf_filename = os.path.basename(pdf_path)
        
        return {
            "message": "Personal PDF report generated successfully",
            "report_path": str(pdf_path),
            "file_name": pdf_filename,
            "download_url": f"/reports/v2/download/{pdf_filename}",
            "user": user.user_name,
            "listening_count": len(history_data),
            "unique_songs": len(set(h.song_id for h in history_data if h.song_id)),
            "format": "pdf"
        }
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating personal PDF report: {str(e)}"
        )


# =================== ОБЩИЕ ЭНДПОИНТЫ ===================

@router.get("/download/{filename}")
async def download_report(filename: str):
    """Download generated PDF report"""
    file_path = REPORTS_DIR / filename
    
    if not file_path.exists():
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Report file not found"
        )
    
    return FileResponse(
        path=file_path,
        filename=filename,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )


@router.get("/list/available")
async def list_available_reports(
    report_type: Optional[str] = Query(None, description="Filter by report type: admin, singer, user"),
    days_old: int = Query(7, ge=1, le=365, description="Reports from last N days")
):
    """List available PDF reports"""
    try:
        cutoff_date = datetime.now() - timedelta(days=days_old)
        
        reports = []
        for file_path in REPORTS_DIR.iterdir():
            if file_path.is_file() and file_path.suffix.lower() == ".pdf":
                # Проверяем тип отчета
                if report_type and not file_path.name.startswith(f"{report_type}_report_"):
                    continue
                
                # Get file stats
                stat = file_path.stat()
                created_time = datetime.fromtimestamp(stat.st_ctime)
                
                # Filter by age
                if created_time < cutoff_date:
                    continue
                
                # Parse filename to extract info
                parts = file_path.stem.split('_')
                if len(parts) >= 3:
                    rep_type = parts[0]
                    user_id = parts[2] if len(parts) > 2 else "unknown"
                    timestamp = parts[3] if len(parts) > 3 else "unknown"
                else:
                    rep_type = "unknown"
                    user_id = "unknown"
                    timestamp = "unknown"
                
                reports.append({
                    "name": file_path.name,
                    "type": rep_type,
                    "format": "pdf",
                    "user_id": user_id,
                    "timestamp": timestamp,
                    "created": created_time.isoformat(),
                    "size_bytes": stat.st_size,
                    "path": str(file_path)
                })
        
        # Sort by creation time (newest first)
        reports.sort(key=lambda x: x["created"], reverse=True)
        
        return {
            "count": len(reports),
            "reports": reports,
            "filters": {
                "report_type": report_type,
                "days_old": days_old
            }
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error listing reports: {str(e)}"
        )


@router.get("/health")
async def reports_health_check():
    """Health check for reports service"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "directories": {
            "reports": {
                "exists": REPORTS_DIR.exists(),
                "path": str(REPORTS_DIR.absolute()),
                "file_count": len(list(REPORTS_DIR.glob("*.pdf"))) if REPORTS_DIR.exists() else 0
            }
        },
        "version": "2.0",
        "format": "pdf"
    }