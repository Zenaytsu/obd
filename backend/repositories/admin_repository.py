from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from models.admin_model import Admin
from schemas.admin_schema import AdminSchema

class AdminRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, admin_data: AdminSchema) -> Admin:
        new_admin = Admin(
            user_name=admin_data.user_name,
            email=admin_data.email,
            password=admin_data.password,
            image_url=admin_data.image_url,
            admin_level=admin_data.admin_level,
            can_manage_users=admin_data.can_manage_users,
            can_manage_content=admin_data.can_manage_content,
            user_type="admin"  # Устанавливаем тип пользователя
        )
        self.session.add(new_admin)
        await self.session.commit()
        await self.session.refresh(new_admin)
        return new_admin

    async def get_all(self) -> List[Admin]:
        query = select(Admin)
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, admin_id: int) -> Optional[Admin]:
        query = select(Admin).where(Admin.id == admin_id)
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_email(self, email: str) -> Optional[Admin]:
        query = select(Admin).where(Admin.email == email)
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, user_name: str) -> List[Admin]:
        query = select(Admin).where(Admin.user_name.ilike(f"%{user_name}%"))
        result = await self.session.execute(query)
        return result.scalars().all()

    async def update(self, admin_id: int, admin_data: AdminSchema) -> Optional[Admin]:
        admin_query = select(Admin).where(Admin.id == admin_id)
        result = await self.session.execute(admin_query)
        admin = result.scalar_one_or_none()
        
        if not admin:
            return None
        
        if admin_data.user_name is not None:
            admin.user_name = admin_data.user_name
        if admin_data.email is not None:
            admin.email = admin_data.email
        if admin_data.password is not None:
            admin.password = admin_data.password
        if admin_data.image_url is not None:
            admin.image_url = admin_data.image_url
        if admin_data.admin_level is not None:
            admin.admin_level = admin_data.admin_level
        if admin_data.can_manage_users is not None:
            admin.can_manage_users = admin_data.can_manage_users
        if admin_data.can_manage_content is not None:
            admin.can_manage_content = admin_data.can_manage_content
        
        await self.session.commit()
        await self.session.refresh(admin)
        return admin

    async def delete(self, admin_id: int) -> bool:
        admin_query = select(Admin).where(Admin.id == admin_id)
        result = await self.session.execute(admin_query)
        admin = result.scalar_one_or_none()
        
        if not admin:
            return False
        
        await self.session.delete(admin)
        await self.session.commit()
        return True