from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.genre_schema import GenreSchema
from repositories.genre_repository import GenreRepository
from database import get_session

router = APIRouter(
    prefix="/genres",
    tags=["genres"]
)

async def get_genre_repository(session: AsyncSession = Depends(get_session)):
    return GenreRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_genre(
    genre_data: GenreSchema,
    repository: GenreRepository = Depends(get_genre_repository)
):
    try:
        genre = await repository.create(genre_data)
        return {
            "message": "Жанр успешно создан",
            "genre_id": genre.id,
            "genre_name": genre.genre_name
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании жанра: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_genres(
    repository: GenreRepository = Depends(get_genre_repository)
):
    try:
        genres = await repository.get_all()
        return [
            {
                "id": genre.id,
                "genre_name": genre.genre_name
            }
            for genre in genres
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении жанров: {str(e)}"
        )

@router.get("/{genre_id}", response_model=dict)
async def get_genre_by_id(
    genre_id: int,
    repository: GenreRepository = Depends(get_genre_repository)
):
    genre = await repository.get_by_id(genre_id)
    if not genre:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Жанр с ID {genre_id} не найден"
        )
    
    return {
        "id": genre.id,
        "genre_name": genre.genre_name
    }

@router.get("/search/{genre_name}", response_model=List[dict])
async def search_genres_by_name(
    genre_name: str,
    repository: GenreRepository = Depends(get_genre_repository)
):
    try:
        genres = await repository.get_by_name(genre_name)
        return [
            {
                "id": genre.id,
                "genre_name": genre.genre_name
            }
            for genre in genres
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске жанров: {str(e)}"
        )

@router.put("/{genre_id}", response_model=dict)
async def update_genre(
    genre_id: int,
    genre_data: GenreSchema,
    repository: GenreRepository = Depends(get_genre_repository)
):
    existing_genre = await repository.get_by_id(genre_id)
    if not existing_genre:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Жанр с ID {genre_id} не найден"
        )
    
    try:
        updated_genre = await repository.update(genre_id, genre_data)
        return {
            "message": "Жанр успешно обновлен",
            "genre_id": updated_genre.id,
            "genre_name": updated_genre.genre_name
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении жанра: {str(e)}"
        )

@router.delete("/{genre_id}", response_model=dict)
async def delete_genre(
    genre_id: int,
    repository: GenreRepository = Depends(get_genre_repository)
):
    existing_genre = await repository.get_by_id(genre_id)
    if not existing_genre:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Жанр с ID {genre_id} не найден"
        )
    
    try:
        await repository.delete(genre_id)
        return {
            "message": "Жанр успешно удален",
            "genre_id": genre_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении жанра: {str(e)}"
        )