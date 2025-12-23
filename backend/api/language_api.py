from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.language_schema import LanguageSchema
from repositories.language_repository import LanguageRepository
from database import get_session

router = APIRouter(
    prefix="/languages",
    tags=["languages"]
)

async def get_language_repository(session: AsyncSession = Depends(get_session)):
    return LanguageRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_language(
    language_data: LanguageSchema,
    repository: LanguageRepository = Depends(get_language_repository)
):
    try:
        language = await repository.create(language_data)
        return {
            "message": "Язык успешно создан",
            "language_id": language.id,
            "language_name": language.language_name
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании языка: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_languages(
    repository: LanguageRepository = Depends(get_language_repository)
):
    try:
        languages = await repository.get_all()
        return [
            {
                "id": language.id,
                "language_name": language.language_name
            }
            for language in languages
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении языков: {str(e)}"
        )

@router.get("/{language_id}", response_model=dict)
async def get_language_by_id(
    language_id: int,
    repository: LanguageRepository = Depends(get_language_repository)
):
    language = await repository.get_by_id(language_id)
    if not language:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Язык с ID {language_id} не найден"
        )
    
    return {
        "id": language.id,
        "language_name": language.language_name
    }

@router.get("/search/{language_name}", response_model=List[dict])
async def search_languages_by_name(
    language_name: str,
    repository: LanguageRepository = Depends(get_language_repository)
):
    try:
        languages = await repository.get_by_name(language_name)
        return [
            {
                "id": language.id,
                "language_name": language.language_name
            }
            for language in languages
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске языков: {str(e)}"
        )

@router.put("/{language_id}", response_model=dict)
async def update_language(
    language_id: int,
    language_data: LanguageSchema,
    repository: LanguageRepository = Depends(get_language_repository)
):
    existing_language = await repository.get_by_id(language_id)
    if not existing_language:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Язык с ID {language_id} не найден"
        )
    
    try:
        updated_language = await repository.update(language_id, language_data)
        return {
            "message": "Язык успешно обновлен",
            "language_id": updated_language.id,
            "language_name": updated_language.language_name
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении языка: {str(e)}"
        )

@router.delete("/{language_id}", response_model=dict)
async def delete_language(
    language_id: int,
    repository: LanguageRepository = Depends(get_language_repository)
):
    existing_language = await repository.get_by_id(language_id)
    if not existing_language:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Язык с ID {language_id} не найден"
        )
    
    try:
        await repository.delete(language_id)
        return {
            "message": "Язык успешно удален",
            "language_id": language_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении языка: {str(e)}"
        )