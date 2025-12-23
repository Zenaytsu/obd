from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from schemas.song_shema import SongSchema
from repositories.song_repository import SongRepository
from database import get_session

router = APIRouter(
    prefix="/songs",
    tags=["songs"]
)

async def get_song_repository(session: AsyncSession = Depends(get_session)):
    return SongRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_song(
    song_data: SongSchema,
    repository: SongRepository = Depends(get_song_repository)
):
    try:
        song = await repository.create(song_data)
        return {
            "message": "Песня успешно создана",
            "song_id": song.id,
            "song_name": song.song_name,
            "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers] if song.singers else []
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании песни: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_songs(
    repository: SongRepository = Depends(get_song_repository)
):
    try:
        songs = await repository.get_all()
        return [
            {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length,
                "song_text_preview": song.song_text[:100] + "..." if len(song.song_text) > 100 else song.song_text,
                "image_url": song.image_url,
                "genre": {"id": song.genre.id, "name": song.genre.genre_name} if song.genre else None,
                "language": {"id": song.language.id, "name": song.language.language_name} if song.language else None,
                "album": {"id": song.album.id, "name": song.album.album_name} if song.album else None,
                "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers] if song.singers else []
            }
            for song in songs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении песен: {str(e)}"
        )

@router.get("/{song_id}", response_model=dict)
async def get_song_by_id(
    song_id: int,
    repository: SongRepository = Depends(get_song_repository)
):
    song = await repository.get_by_id(song_id)
    if not song:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Песня с ID {song_id} не найдена"
        )
    
    return {
        "id": song.id,
        "song_name": song.song_name,
        "song_length": song.song_length,
        "song_text": song.song_text,
        "image_url": song.image_url,
        "genre": {"id": song.genre.id, "name": song.genre.genre_name} if song.genre else None,
        "language": {"id": song.language.id, "name": song.language.language_name} if song.language else None,
        "album": {"id": song.album.id, "name": song.album.album_name} if song.album else None,
        "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers] if song.singers else []
    }

@router.get("/search/name/{song_name}", response_model=List[dict])
async def search_songs_by_name(
    song_name: str,
    repository: SongRepository = Depends(get_song_repository)
):
    try:
        songs = await repository.get_by_name(song_name)
        return [
            {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length,
                "song_text_preview": song.song_text[:100] + "..." if len(song.song_text) > 100 else song.song_text,
                "image_url": song.image_url,
                "genre": {"id": song.genre.id, "name": song.genre.genre_name} if song.genre else None,
                "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers] if song.singers else []
            }
            for song in songs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске песен: {str(e)}"
        )

@router.get("/album/{album_id}", response_model=List[dict])
async def get_songs_by_album(
    album_id: int,
    repository: SongRepository = Depends(get_song_repository)
):
    try:
        songs = await repository.get_by_album(album_id)
        return [
            {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length,
                "song_text_preview": song.song_text[:100] + "..." if len(song.song_text) > 100 else song.song_text,
                "image_url": song.image_url,
                "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers] if song.singers else []
            }
            for song in songs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении песен альбома: {str(e)}"
        )

@router.get("/singer/{singer_id}", response_model=List[dict])
async def get_songs_by_singer(
    singer_id: int,
    repository: SongRepository = Depends(get_song_repository)
):
    try:
        songs = await repository.get_by_singer(singer_id)
        return [
            {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length,
                "song_text_preview": song.song_text[:100] + "..." if len(song.song_text) > 100 else song.song_text,
                "image_url": song.image_url,
                "genre": {"id": song.genre.id, "name": song.genre.genre_name} if song.genre else None,
                "album": {"id": song.album.id, "name": song.album.album_name} if song.album else None
            }
            for song in songs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении песен исполнителя: {str(e)}"
        )

@router.get("/genre/{genre_id}", response_model=List[dict])
async def get_songs_by_genre(
    genre_id: int,
    repository: SongRepository = Depends(get_song_repository)
):
    try:
        songs = await repository.get_by_genre(genre_id)
        return [
            {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length,
                "song_text_preview": song.song_text[:100] + "..." if len(song.song_text) > 100 else song.song_text,
                "image_url": song.image_url,
                "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers] if song.singers else [],
                "album": {"id": song.album.id, "name": song.album.album_name} if song.album else None
            }
            for song in songs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении песен по жанру: {str(e)}"
        )

@router.get("/language/{language_id}", response_model=List[dict])
async def get_songs_by_language(
    language_id: int,
    repository: SongRepository = Depends(get_song_repository)
):
    try:
        songs = await repository.get_by_language(language_id)
        return [
            {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length,
                "song_text_preview": song.song_text[:100] + "..." if len(song.song_text) > 100 else song.song_text,
                "image_url": song.image_url,
                "genre": {"id": song.genre.id, "name": song.genre.genre_name} if song.genre else None,
                "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers] if song.singers else []
            }
            for song in songs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении песен по языку: {str(e)}"
        )

@router.get("/search/filters", response_model=List[dict])
async def search_songs_by_filters(
    genre_id: Optional[int] = Query(None, description="ID жанра"),
    language_id: Optional[int] = Query(None, description="ID языка"),
    album_id: Optional[int] = Query(None, description="ID альбома"),
    singer_id: Optional[int] = Query(None, description="ID исполнителя"),
    min_duration: Optional[float] = Query(None, ge=0, description="Минимальная длительность (в секундах)"),
    max_duration: Optional[float] = Query(None, ge=0, description="Максимальная длительность (в секундах)"),
    repository: SongRepository = Depends(get_song_repository)
):
    try:
        songs = await repository.search_by_filters(
            genre_id=genre_id,
            language_id=language_id,
            album_id=album_id,
            singer_id=singer_id,
            min_duration=min_duration,
            max_duration=max_duration
        )
        return [
            {
                "id": song.id,
                "song_name": song.song_name,
                "song_length": song.song_length,
                "song_text_preview": song.song_text[:100] + "..." if len(song.song_text) > 100 else song.song_text,
                "image_url": song.image_url,
                "genre": {"id": song.genre.id, "name": song.genre.genre_name} if song.genre else None,
                "language": {"id": song.language.id, "name": song.language.language_name} if song.language else None,
                "album": {"id": song.album.id, "name": song.album.album_name} if song.album else None,
                "singers": [{"id": s.id, "stage_name": s.stage_name} for s in song.singers] if song.singers else []
            }
            for song in songs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске песен: {str(e)}"
        )

@router.put("/{song_id}", response_model=dict)
async def update_song(
    song_id: int,
    song_data: SongSchema,
    repository: SongRepository = Depends(get_song_repository)
):
    existing_song = await repository.get_by_id(song_id)
    if not existing_song:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Песня с ID {song_id} не найдена"
        )
    
    try:
        updated_song = await repository.update(song_id, song_data)
        return {
            "message": "Песня успешно обновлена",
            "song_id": updated_song.id,
            "song_name": updated_song.song_name
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении песни: {str(e)}"
        )

@router.delete("/{song_id}", response_model=dict)
async def delete_song(
    song_id: int,
    repository: SongRepository = Depends(get_song_repository)
):
    existing_song = await repository.get_by_id(song_id)
    if not existing_song:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Песня с ID {song_id} не найдена"
        )
    
    try:
        await repository.delete(song_id)
        return {
            "message": "Песня успешно удалена",
            "song_id": song_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении песни: {str(e)}"
        )