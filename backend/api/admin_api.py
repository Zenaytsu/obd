from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.admin_schema import AdminSchema
from repositories.admin_repository import AdminRepository
from database import get_session

router = APIRouter(
    prefix="/admins",
    tags=["admins"]
)

async def get_admin_repository(session: AsyncSession = Depends(get_session)):
    return AdminRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_admin(
    admin_data: AdminSchema,
    repository: AdminRepository = Depends(get_admin_repository)
):
    try:
        admin = await repository.create(admin_data)
        return {
            "message": "Администратор успешно создан",
            "admin_id": admin.id,
            "user_name": admin.user_name,
            "email": admin.email,
            "admin_level": admin.admin_level
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании администратора: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_admins(
    repository: AdminRepository = Depends(get_admin_repository)
):
    try:
        admins = await repository.get_all()
        return [
            {
                "id": admin.id,
                "user_name": admin.user_name,
                "email": admin.email,
                "image_url": admin.image_url,
                "user_type": admin.user_type,
                "admin_level": admin.admin_level,
                "can_manage_users": admin.can_manage_users,
                "can_manage_content": admin.can_manage_content,
                "created_at": admin.created_at.isoformat() if admin.created_at else None
            }
            for admin in admins
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении администраторов: {str(e)}"
        )

@router.get("/{admin_id}", response_model=dict)
async def get_admin_by_id(
    admin_id: int,
    repository: AdminRepository = Depends(get_admin_repository)
):
    admin = await repository.get_by_id(admin_id)
    if not admin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Администратор с ID {admin_id} не найден"
        )
    
    return {
        "id": admin.id,
        "user_name": admin.user_name,
        "email": admin.email,
        "image_url": admin.image_url,
        "user_type": admin.user_type,
        "admin_level": admin.admin_level,
        "can_manage_users": admin.can_manage_users,
        "can_manage_content": admin.can_manage_content,
        "created_at": admin.created_at.isoformat() if admin.created_at else None
    }

@router.get("/search/{user_name}", response_model=List[dict])
async def search_admins_by_name(
    user_name: str,
    repository: AdminRepository = Depends(get_admin_repository)
):
    try:
        admins = await repository.get_by_name(user_name)
        return [
            {
                "id": admin.id,
                "user_name": admin.user_name,
                "email": admin.email,
                "admin_level": admin.admin_level
            }
            for admin in admins
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при поиске администраторов: {str(e)}"
        )

@router.get("/email/{email}", response_model=dict)
async def get_admin_by_email(
    email: str,
    repository: AdminRepository = Depends(get_admin_repository)
):
    admin = await repository.get_by_email(email)
    if not admin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Администратор с email {email} не найден"
        )
    
    return {
        "id": admin.id,
        "user_name": admin.user_name,
        "email": admin.email,
        "admin_level": admin.admin_level
    }

@router.put("/{admin_id}", response_model=dict)
async def update_admin(
    admin_id: int,
    admin_data: AdminSchema,
    repository: AdminRepository = Depends(get_admin_repository)
):
    existing_admin = await repository.get_by_id(admin_id)
    if not existing_admin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Администратор с ID {admin_id} не найден"
        )
    
    try:
        updated_admin = await repository.update(admin_id, admin_data)
        return {
            "message": "Администратор успешно обновлен",
            "admin_id": updated_admin.id,
            "user_name": updated_admin.user_name,
            "admin_level": updated_admin.admin_level
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении администратора: {str(e)}"
        )

@router.delete("/{admin_id}", response_model=dict)
async def delete_admin(
    admin_id: int,
    repository: AdminRepository = Depends(get_admin_repository)
):
    existing_admin = await repository.get_by_id(admin_id)
    if not existing_admin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Администратор с ID {admin_id} не найден"
        )
    
    try:
        await repository.delete(admin_id)
        return {
            "message": "Администратор успешно удален",
            "admin_id": admin_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении администратора: {str(e)}"
        )