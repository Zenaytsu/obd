from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.song_rating_schema import SongRatingSchema, SongRatingResponse
from repositories.song_rating_repository import SongRatingRepository
from database import get_session

router = APIRouter(prefix="/song-ratings", tags=["song-ratings"])

@router.post("/", response_model=SongRatingResponse, status_code=status.HTTP_201_CREATED)
async def rate_song(
    data: SongRatingSchema,
    session: AsyncSession = Depends(get_session)
):
    repo = SongRatingRepository(session)
    try:
        return await repo.create_or_update(data)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании рейтинга: {str(e)}"
        )

@router.get("/song/{song_id}/avg-rating")
async def get_song_avg_rating(
    song_id: int,
    session: AsyncSession = Depends(get_session)
):
    repo = SongRatingRepository(session)
    try:
        rating = await repo.get_song_avg_rating(song_id)
        return {"song_id": song_id, "avg_rating": rating}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении среднего рейтинга: {str(e)}"
        )

@router.get("/top-rated")
async def get_top_rated_songs(
    limit: int = 10,
    session: AsyncSession = Depends(get_session)
):
    repo = SongRatingRepository(session)
    try:
        return await repo.get_top_rated_songs(limit)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении топ песен: {str(e)}"
        )