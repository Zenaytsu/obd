from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.listener_schema import ListenerSchema
from repositories.listener_repository import ListenerRepository
from database import get_session

router = APIRouter(
    prefix="/listeners",
    tags=["listeners"]
)

async def get_listener_repository(session: AsyncSession = Depends(get_session)):
    return ListenerRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_listener(
    listener_data: ListenerSchema,
    repository: ListenerRepository = Depends(get_listener_repository)
):
    try:
        listener = await repository.create(listener_data)
        return {
            "message": "Слушатель успешно создан",
            "listener_id": listener.id,
            "user_name": listener.user_name,
            "email": listener.email
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании слушателя: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_listeners(
    repository: ListenerRepository = Depends(get_listener_repository)
):
    try:
        listeners = await repository.get_all()
        return [
            {
                "id": listener.id,
                "user_name": listener.user_name,
                "email": listener.email,
                "image_url": listener.image_url,
                "user_type": listener.user_type,
                "created_at": listener.created_at.isoformat() if listener.created_at else None
            }
            for listener in listeners
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении слушателей: {str(e)}"
        )

@router.get("/{listener_id}", response_model=dict)
async def get_listener_by_id(
    listener_id: int,
    repository: ListenerRepository = Depends(get_listener_repository)
):
    listener = await repository.get_by_id(listener_id)
    if not listener:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Слушатель с ID {listener_id} не найден"
        )
    
    return {
        "id": listener.id,
        "user_name": listener.user_name,
        "email": listener.email,
        "image_url": listener.image_url,
        "user_type": listener.user_type,
        "created_at": listener.created_at.isoformat() if listener.created_at else None
    }

@router.get("/search/{user_name}", response_model=List[dict])
async def search_listeners_by_name(
    user_name: str,
    repository: ListenerRepository = Depends(get_listener_repository)
):
    try:
        listeners = await repository.get_by_name(user_name)
        return [
            {
                "id": listener.id,
                "user_name": listener.user_name,
                "email": listener.email,
                "image_url": listener.image_url
            }
            for listener in listeners
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске слушателей: {str(e)}"
        )

@router.get("/email/{email}", response_model=dict)
async def get_listener_by_email(
    email: str,
    repository: ListenerRepository = Depends(get_listener_repository)
):
    listener = await repository.get_by_email(email)
    if not listener:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Слушатель с email {email} не найден"
        )
    
    return {
        "id": listener.id,
        "user_name": listener.user_name,
        "email": listener.email,
        "image_url": listener.image_url
    }

@router.put("/{listener_id}", response_model=dict)
async def update_listener(
    listener_id: int,
    listener_data: ListenerSchema,
    repository: ListenerRepository = Depends(get_listener_repository)
):
    existing_listener = await repository.get_by_id(listener_id)
    if not existing_listener:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Слушатель с ID {listener_id} не найден"
        )
    
    try:
        updated_listener = await repository.update(listener_id, listener_data)
        return {
            "message": "Слушатель успешно обновлен",
            "listener_id": updated_listener.id,
            "user_name": updated_listener.user_name
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении слушателя: {str(e)}"
        )

@router.delete("/{listener_id}", response_model=dict)
async def delete_listener(
    listener_id: int,
    repository: ListenerRepository = Depends(get_listener_repository)
):
    existing_listener = await repository.get_by_id(listener_id)
    if not existing_listener:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Слушатель с ID {listener_id} не найден"
        )
    
    try:
        await repository.delete(listener_id)
        return {
            "message": "Слушатель успешно удален",
            "listener_id": listener_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении слушателя: {str(e)}"
        )