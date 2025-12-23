from typing import List, Optional
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from models.language_model import LanguageModel
from models.song_model import SongModel
from schemas.language_schema import LanguageSchema

class LanguageRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, language_data: LanguageSchema) -> LanguageModel:
        new_language = LanguageModel(
            language_name=language_data.language_name
        )
        self.session.add(new_language)
        await self.session.commit()
        await self.session.refresh(new_language)
        return await self.get_by_id(new_language.id)

    async def get_all(self) -> List[LanguageModel]:
        query = select(LanguageModel)
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, language_id: int) -> Optional[LanguageModel]:
        query = select(LanguageModel).where(LanguageModel.id == language_id).options(
            selectinload(LanguageModel.songs)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, language_name: str) -> List[LanguageModel]:
        query = select(LanguageModel).where(LanguageModel.language_name.ilike(f"%{language_name}%"))
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_languages_with_song_count(self) -> List[tuple]:
        # Возвращает языки с количеством песен
        query = (
            select(LanguageModel, func.count(SongModel.id).label("song_count"))
            .join(LanguageModel.songs, isouter=True)
            .group_by(LanguageModel.id)
            .order_by(func.count(SongModel.id).desc())
        )
        result = await self.session.execute(query)
        return result.all()

    async def update(self, language_id: int, language_data: LanguageSchema) -> Optional[LanguageModel]:
        language_query = select(LanguageModel).where(LanguageModel.id == language_id)
        result = await self.session.execute(language_query)
        language = result.scalar_one_or_none()
        
        if not language:
            return None
        
        language.language_name = language_data.language_name
        
        await self.session.commit()
        await self.session.refresh(language)
        return language

    async def delete(self, language_id: int) -> bool:
        language_query = select(LanguageModel).where(LanguageModel.id == language_id)
        result = await self.session.execute(language_query)
        language = result.scalar_one_or_none()
        
        if not language:
            return False
        
        await self.session.delete(language)
        await self.session.commit()
        return True