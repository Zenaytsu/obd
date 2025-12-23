from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
import traceback  # Для детального логгирования ошибок
from schemas.singer_schema import SingerSchema
from repositories.singer_repository import SingerRepository
from database import get_session

router = APIRouter(
    prefix="/singers",
    tags=["singers"]
)

async def get_singer_repository(session: AsyncSession = Depends(get_session)):
    return SingerRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_singer(
    singer_data: SingerSchema,
    repository: SingerRepository = Depends(get_singer_repository)
):
    try:
        singer = await repository.create(singer_data)
        return {
            "message": "Певец успешно создан",
            "singer_id": singer.id,
            "user_name": singer.user_name,
            "stage_name": singer.stage_name,
            "email": singer.email
        }
    except Exception as e:
        print("=" * 50)
        print("🚨 ОШИБКА ПРИ СОЗДАНИИ ПЕВЦА:")
        print(f"Тип ошибки: {type(e).__name__}")
        print(f"Сообщение: {str(e)}")
        print("Трассировка ошибки:")
        print(traceback.format_exc())
        print("=" * 50)
        
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании певца: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_singers(
    repository: SingerRepository = Depends(get_singer_repository)
):
    try:
        singers = await repository.get_all()
        return [
            {
                "id": singer.id,
                "user_name": singer.user_name,
                "stage_name": singer.stage_name,
                "email": singer.email,
                "image_url": singer.image_url,
                "user_type": singer.user_type,
                "created_at": singer.created_at.isoformat() if singer.created_at else None
            }
            for singer in singers
        ]
    except Exception as e:
        print(f"Ошибка при получении певцов: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении певцов: {str(e)}"
        )

@router.get("/{singer_id}", response_model=dict)
async def get_singer_by_id(
    singer_id: int,
    repository: SingerRepository = Depends(get_singer_repository)
):
    singer = await repository.get_by_id(singer_id)
    if not singer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Певец с ID {singer_id} не найден"
        )
    
    return {
        "id": singer.id,
        "user_name": singer.user_name,
        "stage_name": singer.stage_name,
        "email": singer.email,
        "image_url": singer.image_url,
        "user_type": singer.user_type,
        "created_at": singer.created_at.isoformat() if singer.created_at else None
    }

@router.get("/search/{search_term}", response_model=List[dict])
async def search_singers(
    search_term: str,
    repository: SingerRepository = Depends(get_singer_repository)
):
    try:
        # Ищем по имени пользователя
        by_user_name = await repository.get_by_name(search_term)
        # Ищем по сценическому имени
        by_stage_name = await repository.get_by_stage_name(search_term)
        
        # Объединяем результаты, избегая дубликатов
        singers_dict = {}
        for singer in by_user_name + by_stage_name:
            singers_dict[singer.id] = singer
        
        singers = list(singers_dict.values())
        
        return [
            {
                "id": singer.id,
                "user_name": singer.user_name,
                "stage_name": singer.stage_name,
                "email": singer.email,
                "image_url": singer.image_url
            }
            for singer in singers
        ]
    except Exception as e:
        print(f"Ошибка при поиске певцов: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске певцов: {str(e)}"
        )

@router.get("/email/{email}", response_model=dict)
async def get_singer_by_email(
    email: str,
    repository: SingerRepository = Depends(get_singer_repository)
):
    singer = await repository.get_by_email(email)
    if not singer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Певец с email {email} не найден"
        )
    
    return {
        "id": singer.id,
        "user_name": singer.user_name,
        "stage_name": singer.stage_name,
        "email": singer.email,
        "image_url": singer.image_url
    }

@router.put("/{singer_id}", response_model=dict)
async def update_singer(
    singer_id: int,
    singer_data: SingerSchema,
    repository: SingerRepository = Depends(get_singer_repository)
):
    existing_singer = await repository.get_by_id(singer_id)
    if not existing_singer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Певец с ID {singer_id} не найден"
        )
    
    try:
        updated_singer = await repository.update(singer_id, singer_data)
        return {
            "message": "Певец успешно обновлен",
            "singer_id": updated_singer.id,
            "user_name": updated_singer.user_name,
            "stage_name": updated_singer.stage_name
        }
    except Exception as e:
        print(f"Ошибка при обновлении певца: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении певца: {str(e)}"
        )

@router.delete("/{singer_id}", response_model=dict)
async def delete_singer(
    singer_id: int,
    repository: SingerRepository = Depends(get_singer_repository)
):
    existing_singer = await repository.get_by_id(singer_id)
    if not existing_singer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Певец с ID {singer_id} не найден"
        )
    
    try:
        await repository.delete(singer_id)
        return {
            "message": "Певец успешно удален",
            "singer_id": singer_id
        }
    except Exception as e:
        print(f"Ошибка при удалении певца: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении певца: {str(e)}"
        )