from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import FileResponse
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional
import os
from services.pdf_reporter import PDFReporter
from database import get_session

router = APIRouter(
    prefix="/reports",
    tags=["reports"]
)

@router.get("/generate/{report_type}", response_model=dict)
async def generate_report(
    report_type: str,
    title: Optional[str] = None,
    session: AsyncSession = Depends(get_session)
):
    """
    Генерация PDF отчета
    
    report_type: songs, subscriptions, users, combined
    """
    valid_types = ['songs', 'subscriptions', 'users', 'combined']
    
    if report_type not in valid_types:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Тип отчета должен быть одним из: {', '.join(valid_types)}"
        )
    
    try:
        reporter = PDFReporter()
        
        if report_type == 'combined':
            # Для комплексного отчета нужны данные из всех таблиц
            from repositories.song_repository import SongRepository
            from repositories.subscription_repository import SubscriptionRepository
            from repositories.listener_repository import ListenerRepository
            from repositories.singer_repository import SingerRepository
            from repositories.admin_repository import AdminRepository
            
            # Получаем все данные
            song_repo = SongRepository(session)
            subscription_repo = SubscriptionRepository(session)
            listener_repo = ListenerRepository(session)
            singer_repo = SingerRepository(session)
            admin_repo = AdminRepository(session)
            
            songs = await song_repo.get_all()
            subscriptions = await subscription_repo.get_all()
            listeners = await listener_repo.get_all()
            singers = await singer_repo.get_all()
            admins = await admin_repo.get_all()
            
            # Преобразуем данные
            songs_data = []
            for song in songs:
                songs_data.append({
                    'song_name': song.song_name,
                    'song_length': song.song_length,
                    'genre': song.genre.genre_name if song.genre else '',
                    'language': song.language.language_name if song.language else '',
                    'album': song.album.album_name if song.album else ''
                })
            
            from datetime import datetime
            subs_data = []
            for sub in subscriptions:
                subs_data.append({
                    'listener_name': sub.listener.user_name if sub.listener else '',
                    'tariff_name': sub.tariff.tariff_name if sub.tariff else '',
                    'price': sub.tariff.price if sub.tariff else 0,
                    'start_date': sub.start_date.isoformat() if sub.start_date else '',
                    'end_date': sub.end_date.isoformat() if sub.end_date else '',
                    'is_active': sub.end_date > datetime.utcnow() if sub.end_date else False
                })
            
            users_data = []
            for listener in listeners:
                users_data.append({
                    'user_name': listener.user_name,
                    'email': listener.email,
                    'user_type': 'listener',
                    'created_at': listener.created_at.strftime('%d.%m.%Y'),
                    'has_subscription': listener.subscription is not None
                })
            
            for singer in singers:
                users_data.append({
                    'user_name': singer.user_name,
                    'email': singer.email,
                    'user_type': 'singer',
                    'created_at': singer.created_at.strftime('%d.%m.%Y'),
                    'has_subscription': False
                })
            
            for admin in admins:
                users_data.append({
                    'user_name': admin.user_name,
                    'email': admin.email,
                    'user_type': 'admin',
                    'created_at': admin.created_at.strftime('%d.%m.%Y'),
                    'has_subscription': False
                })
            
            report_path = reporter.generate_combined_report(
                songs_data, subs_data, users_data
            )
        else:
            # Используем метод генерации из БД
            report_path = await reporter.generate_report_from_db(
                session, report_type
            )
        
        return {
            "message": f"Отчет '{report_type}' успешно сгенерирован",
            "report_path": report_path,
            "file_name": os.path.basename(report_path),
            "download_url": f"/reports/download/{os.path.basename(report_path)}"
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при генерации отчета: {str(e)}"
        )

@router.get("/download/{filename}")
async def download_report(filename: str):
    """
    Скачивание сгенерированного отчета
    """
    file_path = f"reports/{filename}"
    
    if not os.path.exists(file_path):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Файл отчета не найден"
        )
    
    return FileResponse(
        path=file_path,
        filename=f"report_{filename}",
        media_type="application/pdf"
    )

@router.get("/list", response_model=dict)
async def list_reports():
    """
    Получение списка доступных отчетов
    """
    try:
        reports_dir = "reports"
        if not os.path.exists(reports_dir):
            os.makedirs(reports_dir)
        
        files = os.listdir(reports_dir)
        pdf_files = [f for f in files if f.endswith('.pdf')]
        
        # Сортируем по дате создания (новые первыми)
        pdf_files.sort(key=lambda x: os.path.getctime(os.path.join(reports_dir, x)), reverse=True)
        
        reports_info = []
        for file in pdf_files[:10]:  # Последние 10 отчетов
            file_path = os.path.join(reports_dir, file)
            stats = os.stat(file_path)
            reports_info.append({
                "filename": file,
                "created": os.path.getctime(file_path),
                "size": stats.st_size,
                "download_url": f"/reports/download/{file}"
            })
        
        return {
            "reports": reports_info,
            "total_count": len(pdf_files)
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении списка отчетов: {str(e)}"
        )