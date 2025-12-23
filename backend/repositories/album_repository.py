from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from models.album_model import AlbumModel
from schemas.album_schema import AlbumSchema

class AlbumRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, album_data: AlbumSchema) -> AlbumModel:
        new_album = AlbumModel(
            album_name=album_data.album_name,
            number_of_tracks=album_data.number_of_tracks,
            date_release=album_data.date_release,
            image_url=album_data.image_url,
            singer_id=album_data.singer_id,
        )
        self.session.add(new_album)
        await self.session.commit()
        await self.session.refresh(new_album)
        return await self.get_by_id(new_album.id)

    async def get_all(self) -> List[AlbumModel]:
        query = select(AlbumModel).options(
            selectinload(AlbumModel.singer),
            selectinload(AlbumModel.songs)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, album_id: int) -> Optional[AlbumModel]:
        query = select(AlbumModel).where(AlbumModel.id == album_id).options(
            selectinload(AlbumModel.singer),
            selectinload(AlbumModel.songs)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, album_name: str) -> List[AlbumModel]:
        query = select(AlbumModel).where(AlbumModel.album_name.ilike(f"%{album_name}%")).options(
            selectinload(AlbumModel.singer)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_singer(self, singer_id: int) -> List[AlbumModel]:
        query = select(AlbumModel).where(AlbumModel.singer_id == singer_id).options(
            selectinload(AlbumModel.songs)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_albums_with_songs_count(self) -> List[tuple]:
        # Возвращает альбомы с количеством песен в них
        query = select(AlbumModel).options(
            selectinload(AlbumModel.songs),
            selectinload(AlbumModel.singer)
        )
        result = await self.session.execute(query)
        albums = result.scalars().all()
        
        return [(album, len(album.songs)) for album in albums]

    async def update(self, album_id: int, album_data: AlbumSchema) -> Optional[AlbumModel]:
        album_query = select(AlbumModel).where(AlbumModel.id == album_id)
        result = await self.session.execute(album_query)
        album = result.scalar_one_or_none()
        
        if not album:
            return None
        
        album.album_name = album_data.album_name
        album.number_of_tracks = album_data.number_of_tracks
        album.date_release = album_data.date_release
        album.image_url = album_data.image_url
        album.singer_id = album_data.singer_id
        
        await self.session.commit()
        return await self.get_by_id(album_id)

    async def delete(self, album_id: int) -> bool:
        album_query = select(AlbumModel).where(AlbumModel.id == album_id)
        result = await self.session.execute(album_query)
        album = result.scalar_one_or_none()
        
        if not album:
            return False
        
        await self.session.delete(album)
        await self.session.commit()
        return True