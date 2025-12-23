from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.tariff_schema import TariffSchema
from repositories.tariff_repository import TariffRepository
from database import get_session

router = APIRouter(
    prefix="/tariffs",
    tags=["tariffs"]
)

async def get_tariff_repository(session: AsyncSession = Depends(get_session)):
    return TariffRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_tariff(
    tariff_data: TariffSchema,
    repository: TariffRepository = Depends(get_tariff_repository)
):
    try:
        tariff = await repository.create(tariff_data)
        return {
            "message": "Тариф успешно создан",
            "tariff_id": tariff.id,
            "tariff_name": tariff.tariff_name,
            "price": tariff.price
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании тарифа: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_tariffs(
    repository: TariffRepository = Depends(get_tariff_repository)
):
    try:
        tariffs = await repository.get_all()
        return [
            {
                "id": tariff.id,
                "tariff_name": tariff.tariff_name,
                "price": tariff.price,
                "description": tariff.description
            }
            for tariff in tariffs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении тарифов: {str(e)}"
        )

@router.get("/{tariff_id}", response_model=dict)
async def get_tariff_by_id(
    tariff_id: int,
    repository: TariffRepository = Depends(get_tariff_repository)
):
    tariff = await repository.get_by_id(tariff_id)
    if not tariff:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Тариф с ID {tariff_id} не найден"
        )
    
    return {
        "id": tariff.id,
        "tariff_name": tariff.tariff_name,
        "price": tariff.price,
        "description": tariff.description
    }

@router.get("/search/{tariff_name}", response_model=List[dict])
async def search_tariffs_by_name(
    tariff_name: str,
    repository: TariffRepository = Depends(get_tariff_repository)
):
    try:
        tariffs = await repository.get_by_name(tariff_name)
        return [
            {
                "id": tariff.id,
                "tariff_name": tariff.tariff_name,
                "price": tariff.price,
                "description": tariff.description
            }
            for tariff in tariffs
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске тарифов: {str(e)}"
        )

@router.put("/{tariff_id}", response_model=dict)
async def update_tariff(
    tariff_id: int,
    tariff_data: TariffSchema,
    repository: TariffRepository = Depends(get_tariff_repository)
):
    existing_tariff = await repository.get_by_id(tariff_id)
    if not existing_tariff:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Тариф с ID {tariff_id} не найден"
        )
    
    try:
        updated_tariff = await repository.update(tariff_id, tariff_data)
        return {
            "message": "Тариф успешно обновлен",
            "tariff_id": updated_tariff.id,
            "tariff_name": updated_tariff.tariff_name
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении тарифа: {str(e)}"
        )

@router.delete("/{tariff_id}", response_model=dict)
async def delete_tariff(
    tariff_id: int,
    repository: TariffRepository = Depends(get_tariff_repository)
):
    existing_tariff = await repository.get_by_id(tariff_id)
    if not existing_tariff:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Тариф с ID {tariff_id} не найден"
        )
    
    try:
        await repository.delete(tariff_id)
        return {
            "message": "Тариф успешно удален",
            "tariff_id": tariff_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении тарифа: {str(e)}"
        )