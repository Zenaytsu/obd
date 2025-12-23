from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.listening_history_schema import ListeningHistorySchema, ListeningHistoryResponse
from repositories.listening_history_repository import ListeningHistoryRepository
from database import get_session

router = APIRouter(prefix="/listening-history", tags=["listening-history"])

@router.post("/", response_model=ListeningHistoryResponse)
async def add_listening_history(
    data: ListeningHistorySchema,
    session: AsyncSession = Depends(get_session)
):
    repo = ListeningHistoryRepository(session)
    return await repo.create(data)

@router.get("/listener/{listener_id}", response_model=List[ListeningHistoryResponse])
async def get_listener_history(
    listener_id: int,
    days: int = 30,
    session: AsyncSession = Depends(get_session)
):
    repo = ListeningHistoryRepository(session)
    return await repo.get_by_listener(listener_id, days)

@router.get("/stats/{listener_id}")
async def get_listener_stats(
    listener_id: int,
    session: AsyncSession = Depends(get_session)
):
    repo = ListeningHistoryRepository(session)
    return await repo.get_listener_stats(listener_id)