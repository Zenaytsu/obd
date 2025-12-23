from typing import List, Optional, Dict, Any
from sqlalchemy import select, func, or_, and_
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from models.song_model import SongModel
from models.singer_model import Singer
from models.genre_model import GenreModel
from models.language_model import LanguageModel
from models.album_model import AlbumModel
from schemas.song_shema import SongSchema

class SongRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, song_data: SongSchema) -> SongModel:
        new_song = SongModel(
            song_name=song_data.song_name,
            song_length=song_data.song_length,
            song_text=song_data.song_text,
            image_url=song_data.image_url,
            genre_id=song_data.genre_id,
            language_id=song_data.language_id,
            album_id=song_data.album_id
        )
        
        if song_data.singer_ids:
            singers_stmt = select(Singer).where(Singer.id.in_(song_data.singer_ids))
            result = await self.session.execute(singers_stmt)
            singers = result.scalars().all()
            new_song.singers = singers
        
        self.session.add(new_song)
        await self.session.commit()
        await self.session.refresh(new_song)
        return await self.get_by_id(new_song.id)

    async def get_all(self) -> List[SongModel]:
        query = select(SongModel).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language),
            selectinload(SongModel.album)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, song_id: int) -> Optional[SongModel]:
        query = select(SongModel).where(SongModel.id == song_id).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language),
            selectinload(SongModel.album)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, song_name: str) -> List[SongModel]:
        query = select(SongModel).where(SongModel.song_name.ilike(f"%{song_name}%")).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_singer(self, singer_id: int) -> List[SongModel]:
        query = select(SongModel).join(SongModel.singers).where(Singer.id == singer_id).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language),
            selectinload(SongModel.album)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_album(self, album_id: int) -> List[SongModel]:
        query = select(SongModel).where(SongModel.album_id == album_id).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_genre(self, genre_id: int) -> List[SongModel]:
        query = select(SongModel).where(SongModel.genre_id == genre_id).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language),
            selectinload(SongModel.album)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_language(self, language_id: int) -> List[SongModel]:
        query = select(SongModel).where(SongModel.language_id == language_id).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language),
            selectinload(SongModel.album)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def search_by_filters(
        self, 
        genre_id: Optional[int] = None,
        language_id: Optional[int] = None,
        album_id: Optional[int] = None,
        singer_id: Optional[int] = None,
        min_duration: Optional[float] = None,
        max_duration: Optional[float] = None,
        search_text: Optional[str] = None
    ) -> List[SongModel]:
        query = select(SongModel).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language),
            selectinload(SongModel.album)
        )
        
        conditions = []
        
        if genre_id:
            conditions.append(SongModel.genre_id == genre_id)
        if language_id:
            conditions.append(SongModel.language_id == language_id)
        if album_id:
            conditions.append(SongModel.album_id == album_id)
        if singer_id:
            query = query.join(SongModel.singers).where(Singer.id == singer_id)
        if min_duration:
            conditions.append(SongModel.song_length >= min_duration)
        if max_duration:
            conditions.append(SongModel.song_length <= max_duration)
        if search_text:
            conditions.append(
                or_(
                    SongModel.song_name.ilike(f"%{search_text}%"),
                    SongModel.song_text.ilike(f"%{search_text}%")
                )
            )
        
        if conditions:
            query = query.where(and_(*conditions))
        
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_songs_with_stats(self) -> List[Dict[str, Any]]:
        """Получить песни со статистикой прослушиваний и оценок"""
        from models.listening_history_model import ListeningHistoryModel
        from models.song_rating_model import SongRatingModel
        
        # Получаем все песни с нужными отношениями
        query = select(SongModel).options(
            selectinload(SongModel.singers),
            selectinload(SongModel.genre),
            selectinload(SongModel.language),
            selectinload(SongModel.album),
            selectinload(SongModel.listening_history),
            selectinload(SongModel.song_ratings)
        )
        
        result = await self.session.execute(query)
        songs = result.scalars().all()
        
        songs_with_stats = []
        for song in songs:
            # Статистика прослушиваний
            play_count = len(song.listening_history)
            
            # Статистика оценок
            avg_rating = None
            rating_count = len(song.song_ratings)
            if rating_count > 0:
                total_rating = sum(rating.rating for rating in song.song_ratings)
                avg_rating = round(total_rating / rating_count, 2)
            
            # Информация о песне
            song_info = {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length,
                "genre": song.genre.genre_name if song.genre else None,
                "language": song.language.language_name if song.language else None,
                "album": song.album.album_name if song.album else None,
                "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers],
                "play_count": play_count,
                "avg_rating": avg_rating,
                "rating_count": rating_count,
                "total_listening_time": play_count * song.song_length,  # примерное время
                "popularity_score": play_count * (avg_rating or 1)  # примерный score
            }
            
            songs_with_stats.append(song_info)
        
        return songs_with_stats

    async def get_popular_songs(self, limit: int = 10) -> List[Dict[str, Any]]:
        """Получить самые популярные песни (по количеству прослушиваний)"""
        songs_with_stats = await self.get_songs_with_stats()
        
        # Сортируем по количеству прослушиваний
        songs_with_stats.sort(key=lambda x: x['play_count'], reverse=True)
        
        return songs_with_stats[:limit]

    async def get_top_rated_songs(self, limit: int = 10) -> List[Dict[str, Any]]:
        """Получить песни с наивысшим рейтингом (минимум 5 оценок)"""
        songs_with_stats = await self.get_songs_with_stats()
        
        # Фильтруем песни с хотя бы 5 оценками
        rated_songs = [song for song in songs_with_stats if song['rating_count'] >= 5]
        
        # Сортируем по среднему рейтингу
        rated_songs.sort(key=lambda x: x['avg_rating'] or 0, reverse=True)
        
        return rated_songs[:limit]

    async def get_songs_by_popularity_score(self, limit: int = 10) -> List[Dict[str, Any]]:
        """Получить песни по общему score (популярность * рейтинг)"""
        songs_with_stats = await self.get_songs_with_stats()
        
        # Сортируем по popularity_score
        songs_with_stats.sort(key=lambda x: x['popularity_score'], reverse=True)
        
        return songs_with_stats[:limit]

    async def update(self, song_id: int, song_data: SongSchema) -> Optional[SongModel]:
        query = select(SongModel).where(SongModel.id == song_id).options(
            selectinload(SongModel.singers)
        )
        result = await self.session.execute(query)
        song = result.scalar_one_or_none()
        
        if not song:
            return None
        
        song.song_name = song_data.song_name
        song.song_length = song_data.song_length
        song.song_text = song_data.song_text
        song.image_url = song_data.image_url
        song.genre_id = song_data.genre_id
        song.language_id = song_data.language_id
        song.album_id = song_data.album_id
        
        if song_data.singer_ids is not None:
            singers_stmt = select(Singer).where(Singer.id.in_(song_data.singer_ids))
            result = await self.session.execute(singers_stmt)
            song.singers = list(result.scalars().all())
        
        await self.session.commit()
        return await self.get_by_id(song_id)

    async def delete(self, song_id: int) -> bool:
        song_query = select(SongModel).where(SongModel.id == song_id)
        result = await self.session.execute(song_query)
        song = result.scalar_one_or_none()
        
        if not song:
            return False
        
        await self.session.delete(song)
        await self.session.commit()
        return True

    async def get_statistics(self) -> Dict[str, Any]:
        """Получить общую статистику по песням"""
        # Общее количество песен
        total_songs_query = select(func.count(SongModel.id))
        total_songs_result = await self.session.execute(total_songs_query)
        total_songs = total_songs_result.scalar() or 0
        
        # Средняя длительность
        avg_length_query = select(func.avg(SongModel.song_length))
        avg_length_result = await self.session.execute(avg_length_query)
        avg_length = avg_length_result.scalar() or 0
        
        # Песни по жанрам
        genre_stats_query = (
            select(
                GenreModel.genre_name,
                func.count(SongModel.id).label("song_count")
            )
            .join(SongModel, SongModel.genre_id == GenreModel.id, isouter=True)
            .group_by(GenreModel.id, GenreModel.genre_name)
            .order_by(func.count(SongModel.id).desc())
        )
        genre_stats_result = await self.session.execute(genre_stats_query)
        genre_stats = [
            {"genre": row[0], "count": row[1]}
            for row in genre_stats_result.all()
        ]
        
        # Песни по языкам
        language_stats_query = (
            select(
                LanguageModel.language_name,
                func.count(SongModel.id).label("song_count")
            )
            .join(SongModel, SongModel.language_id == LanguageModel.id, isouter=True)
            .group_by(LanguageModel.id, LanguageModel.language_name)
            .order_by(func.count(SongModel.id).desc())
        )
        language_stats_result = await self.session.execute(language_stats_query)
        language_stats = [
            {"language": row[0], "count": row[1]}
            for row in language_stats_result.all()
        ]
        
        return {
            "total_songs": total_songs,
            "avg_length": float(avg_length),
            "genre_stats": genre_stats,
            "language_stats": language_stats
        }