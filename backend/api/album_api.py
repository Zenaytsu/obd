from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.album_schema import AlbumSchema
from repositories.album_repository import AlbumRepository
from database import get_session

router = APIRouter(
    prefix="/albums",
    tags=["albums"]
)

async def get_album_repository(session: AsyncSession = Depends(get_session)):
    return AlbumRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_album(
    album_data: AlbumSchema,
    repository: AlbumRepository = Depends(get_album_repository)
):
    try:
        album = await repository.create(album_data)
        return {
            "message": "Альбом успешно создан",
            "album_id": album.id,
            "album_name": album.album_name,
            "singer_id": album.singer_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании альбома: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_albums(
    repository: AlbumRepository = Depends(get_album_repository)
):
    try:
        albums = await repository.get_all()
        return [
            {
                "id": album.id,
                "album_name": album.album_name,
                "number_of_tracks": album.number_of_tracks,
                "date_release": album.date_release.isoformat() if album.date_release else None,
                "image_url": album.image_url,
                "singer": {
                    "id": album.singer.id,
                    "stage_name": album.singer.stage_name
                } if album.singer else None,
                "songs_count": len(album.songs) if album.songs else 0
            }
            for album in albums
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении альбомов: {str(e)}"
        )

@router.get("/{album_id}", response_model=dict)
async def get_album_by_id(
    album_id: int,
    repository: AlbumRepository = Depends(get_album_repository)
):
    album = await repository.get_by_id(album_id)
    if not album:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Альбом с ID {album_id} не найден"
        )
    
    return {
        "id": album.id,
        "album_name": album.album_name,
        "number_of_tracks": album.number_of_tracks,
        "date_release": album.date_release.isoformat() if album.date_release else None,
        "image_url": album.image_url,
        "singer": {
            "id": album.singer.id,
            "stage_name": album.singer.stage_name,
            "user_name": album.singer.user_name
        } if album.singer else None,
        "songs": [
            {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length
            }
            for song in album.songs
        ] if album.songs else []
    }

@router.get("/search/name/{album_name}", response_model=List[dict])
async def search_albums_by_name(
    album_name: str,
    repository: AlbumRepository = Depends(get_album_repository)
):
    try:
        albums = await repository.get_by_name(album_name)
        return [
            {
                "id": album.id,
                "album_name": album.album_name,
                "number_of_tracks": album.number_of_tracks,
                "date_release": album.date_release.isoformat() if album.date_release else None,
                "image_url": album.image_url,
                "singer": {
                    "id": album.singer.id,
                    "stage_name": album.singer.stage_name
                } if album.singer else None
            }
            for album in albums
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске альбомов: {str(e)}"
        )

@router.get("/singer/{singer_id}", response_model=List[dict])
async def get_albums_by_singer(
    singer_id: int,
    repository: AlbumRepository = Depends(get_album_repository)
):
    try:
        albums = await repository.get_by_singer(singer_id)
        return [
            {
                "id": album.id,
                "album_name": album.album_name,
                "number_of_tracks": album.number_of_tracks,
                "date_release": album.date_release.isoformat() if album.date_release else None,
                "image_url": album.image_url,
                "songs_count": len(album.songs) if album.songs else 0
            }
            for album in albums
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении альбомов исполнителя: {str(e)}"
        )

@router.put("/{album_id}", response_model=dict)
async def update_album(
    album_id: int,
    album_data: AlbumSchema,
    repository: AlbumRepository = Depends(get_album_repository)
):
    existing_album = await repository.get_by_id(album_id)
    if not existing_album:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Альбом с ID {album_id} не найден"
        )
    
    try:
        updated_album = await repository.update(album_id, album_data)
        return {
            "message": "Альбом успешно обновлен",
            "album_id": updated_album.id,
            "album_name": updated_album.album_name
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении альбома: {str(e)}"
        )

@router.delete("/{album_id}", response_model=dict)
async def delete_album(
    album_id: int,
    repository: AlbumRepository = Depends(get_album_repository)
):
    existing_album = await repository.get_by_id(album_id)
    if not existing_album:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Альбом с ID {album_id} не найден"
        )
    
    try:
        await repository.delete(album_id)
        return {
            "message": "Альбом успешно удален",
            "album_id": album_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении альбома: {str(e)}"
        )