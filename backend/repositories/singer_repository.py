from typing import List, Optional
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from models.singer_model import Singer
from models.song_model import SongModel
from models.album_model import AlbumModel
from schemas.singer_schema import SingerSchema

class SingerRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, singer_data: SingerSchema) -> Singer:
        new_singer = Singer(
            user_name=singer_data.user_name,
            email=singer_data.email,
            password=singer_data.password,
            stage_name=singer_data.stage_name,
            image_url=singer_data.image_url,
            user_type="singer"
        )
        self.session.add(new_singer)
        await self.session.commit()
        await self.session.refresh(new_singer)
        return await self.get_by_id(new_singer.id)

    async def get_all(self) -> List[Singer]:
        query = select(Singer).options(
            selectinload(Singer.songs),
            selectinload(Singer.albums)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, singer_id: int) -> Optional[Singer]:
        query = select(Singer).where(Singer.id == singer_id).options(
            selectinload(Singer.songs),
            selectinload(Singer.albums)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_email(self, email: str) -> Optional[Singer]:
        query = select(Singer).where(Singer.email == email).options(
            selectinload(Singer.songs)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, user_name: str) -> List[Singer]:
        query = select(Singer).where(Singer.user_name.ilike(f"%{user_name}%"))
        result = await self.session.execute(query)
        return result.scalars().all()
    
    async def get_by_stage_name(self, stage_name: str) -> List[Singer]:
        query = select(Singer).where(Singer.stage_name.ilike(f"%{stage_name}%")).options(
            selectinload(Singer.songs)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_top_singers_by_songs_count(self, limit: int = 10) -> List[tuple]:
        # Возвращает топ исполнителей по количеству песен
        query = (
            select(Singer, func.count(SongModel.id).label("song_count"))
            .join(Singer.songs)
            .group_by(Singer.id)
            .order_by(func.count(SongModel.id).desc())
            .limit(limit)
        )
        result = await self.session.execute(query)
        return result.all()

    async def get_singers_with_stats(self) -> List[tuple]:
        # Возвращает исполнителей со статистикой
        query = select(Singer).options(
            selectinload(Singer.songs),
            selectinload(Singer.albums)
        )
        result = await self.session.execute(query)
        singers = result.scalars().all()
        
        stats = []
        for singer in singers:
            song_count = len(singer.songs)
            album_count = len(singer.albums)
            stats.append((singer, song_count, album_count))
        
        return stats

    async def update(self, singer_id: int, singer_data: SingerSchema) -> Optional[Singer]:
        singer_query = select(Singer).where(Singer.id == singer_id)
        result = await self.session.execute(singer_query)
        singer = result.scalar_one_or_none()
        
        if not singer:
            return None
        
        singer.user_name = singer_data.user_name
        singer.email = singer_data.email
        singer.password = singer_data.password
        singer.image_url = singer_data.image_url
        singer.stage_name = singer_data.stage_name
        
        await self.session.commit()
        return await self.get_by_id(singer_id)

    async def delete(self, singer_id: int) -> bool:
        singer_query = select(Singer).where(Singer.id == singer_id)
        result = await self.session.execute(singer_query)
        singer = result.scalar_one_or_none()
        
        if not singer:
            return False
        
        await self.session.delete(singer)
        await self.session.commit()
        return True