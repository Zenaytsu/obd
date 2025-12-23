from typing import List, Optional, Dict, Any
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime, timedelta
from models.listening_history_model import ListeningHistoryModel
from schemas.listening_history_schema import ListeningHistorySchema

class ListeningHistoryRepository:
    def __init__(self, session: AsyncSession):
        self.session = session
    
    async def create(self, data: ListeningHistorySchema) -> ListeningHistoryModel:
        history = ListeningHistoryModel(**data.model_dump())
        self.session.add(history)
        await self.session.commit()
        await self.session.refresh(history)
        return history
    
    async def get_by_listener(self, listener_id: int, days: int = 30) -> List[ListeningHistoryModel]:
        cutoff_date = datetime.utcnow() - timedelta(days=days)
        query = select(ListeningHistoryModel).where(
            ListeningHistoryModel.listener_id == listener_id,
            ListeningHistoryModel.listen_date >= cutoff_date
        ).order_by(ListeningHistoryModel.listen_date.desc())
        result = await self.session.execute(query)
        return result.scalars().all()
    
    async def get_listener_stats(self, listener_id: int) -> Dict[str, Any]:
        # Общее время прослушивания
        total_time = await self.session.execute(
            select(func.sum(ListeningHistoryModel.duration))
            .where(ListeningHistoryModel.listener_id == listener_id)
        )
        total_time = total_time.scalar() or 0
        
        # Количество прослушиваний
        play_count = await self.session.execute(
            select(func.count(ListeningHistoryModel.id))
            .where(ListeningHistoryModel.listener_id == listener_id)
        )
        play_count = play_count.scalar() or 0
        
        # Уникальных песен
        unique_songs = await self.session.execute(
            select(func.count(func.distinct(ListeningHistoryModel.song_id)))
            .where(ListeningHistoryModel.listener_id == listener_id)
        )
        unique_songs = unique_songs.scalar() or 0
        
        return {
            "total_listening_time": total_time,
            "play_count": play_count,
            "unique_songs": unique_songs
        }
    
    async def get_popular_songs(self, limit: int = 10) -> List[Dict]:
        query = (
            select(
                ListeningHistoryModel.song_id,
                func.count(ListeningHistoryModel.id).label("play_count")
            )
            .group_by(ListeningHistoryModel.song_id)
            .order_by(func.count(ListeningHistoryModel.id).desc())
            .limit(limit)
        )
        result = await self.session.execute(query)
        return [{"song_id": row[0], "play_count": row[1]} for row in result.all()]