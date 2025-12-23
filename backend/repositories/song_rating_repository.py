from typing import List, Optional, Dict, Any
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from models.song_rating_model import SongRatingModel
from schemas.song_rating_schema import SongRatingSchema
from models.listener_model import Listener
from models.song_model import SongModel

class SongRatingRepository:
    def __init__(self, session: AsyncSession):
        self.session = session
    
    async def create_or_update(self, data: SongRatingSchema) -> SongRatingModel:
        # Проверяем существование listener и song
        # Проверяем listener
        listener_query = select(Listener).where(Listener.id == data.listener_id)
        listener_result = await self.session.execute(listener_query)
        listener = listener_result.scalar_one_or_none()
        
        if not listener:
            raise ValueError(f"Listener with id {data.listener_id} does not exist")
        
        # Проверяем song
        song_query = select(SongModel).where(SongModel.id == data.song_id)
        song_result = await self.session.execute(song_query)
        song = song_result.scalar_one_or_none()
        
        if not song:
            raise ValueError(f"Song with id {data.song_id} does not exist")
        
        # Проверяем существующий рейтинг
        query = select(SongRatingModel).where(
            SongRatingModel.listener_id == data.listener_id,
            SongRatingModel.song_id == data.song_id
        )
        result = await self.session.execute(query)
        existing = result.scalar_one_or_none()
        
        if existing:
            existing.rating = data.rating
            await self.session.commit()
            await self.session.refresh(existing)
            return existing
        else:
            rating = SongRatingModel(**data.model_dump())
            self.session.add(rating)
            await self.session.commit()
            await self.session.refresh(rating)
            return rating
    
    async def get_song_avg_rating(self, song_id: int) -> Optional[float]:
        query = select(func.avg(SongRatingModel.rating)).where(SongRatingModel.song_id == song_id)
        result = await self.session.execute(query)
        return result.scalar()
    
    async def get_listener_ratings(self, listener_id: int) -> List[SongRatingModel]:
        query = select(SongRatingModel).where(SongRatingModel.listener_id == listener_id)
        result = await self.session.execute(query)
        return result.scalars().all()
    
    async def get_top_rated_songs(self, limit: int = 10) -> List[Dict]:
        query = (
            select(
                SongRatingModel.song_id,
                func.avg(SongRatingModel.rating).label("avg_rating"),
                func.count(SongRatingModel.id).label("rating_count")
            )
            .group_by(SongRatingModel.song_id)
            .having(func.count(SongRatingModel.id) >= 5)
            .order_by(func.avg(SongRatingModel.rating).desc())
            .limit(limit)
        )
        result = await self.session.execute(query)
        return [
            {"song_id": row[0], "avg_rating": float(row[1]), "rating_count": row[2]}
            for row in result.all()
        ]