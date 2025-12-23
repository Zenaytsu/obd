from typing import List, Optional
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from models.genre_model import GenreModel
from models.song_model import SongModel
from schemas.genre_schema import GenreSchema

class GenreRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, genre_data: GenreSchema) -> GenreModel:
        new_genre = GenreModel(
            genre_name=genre_data.genre_name
        )
        self.session.add(new_genre)
        await self.session.commit()
        await self.session.refresh(new_genre)
        return new_genre

    async def get_all(self) -> List[GenreModel]:
        query = select(GenreModel)
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, genre_id: int) -> Optional[GenreModel]:
        query = select(GenreModel).where(GenreModel.id == genre_id).options(
            selectinload(GenreModel.songs)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, genre_name: str) -> List[GenreModel]:
        query = select(GenreModel).where(GenreModel.genre_name.ilike(f"%{genre_name}%"))
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_genres_with_song_count(self) -> List[tuple]:
        # Возвращает жанры с количеством песен
        query = (
            select(GenreModel, func.count(SongModel.id).label("song_count"))
            .join(GenreModel.songs, isouter=True)
            .group_by(GenreModel.id)
            .order_by(func.count(SongModel.id).desc())
        )
        result = await self.session.execute(query)
        return result.all()

    async def get_popular_genres(self, limit: int = 5) -> List[GenreModel]:
        query = (
            select(GenreModel)
            .join(GenreModel.songs)
            .group_by(GenreModel.id)
            .order_by(func.count(SongModel.id).desc())
            .limit(limit)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def update(self, genre_id: int, genre_data: GenreSchema) -> Optional[GenreModel]:
        genre_query = select(GenreModel).where(GenreModel.id == genre_id)
        result = await self.session.execute(genre_query)
        genre = result.scalar_one_or_none()
        
        if not genre:
            return None
        
        genre.genre_name = genre_data.genre_name
        
        await self.session.commit()
        await self.session.refresh(genre)
        return genre

    async def delete(self, genre_id: int) -> bool:
        genre_query = select(GenreModel).where(GenreModel.id == genre_id)
        result = await self.session.execute(genre_query)
        genre = result.scalar_one_or_none()
        
        if not genre:
            return False
        
        await self.session.delete(genre)
        await self.session.commit()
        return True