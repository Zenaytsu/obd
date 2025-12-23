from typing import List, Optional
from sqlalchemy import select, and_
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime
from models.listener_model import Listener
from models.subscription_model import SubscriptionModel
from schemas.listener_schema import ListenerSchema

class ListenerRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, listener_data: ListenerSchema) -> Listener:
        new_listener = Listener(
            user_name=listener_data.user_name,
            username=listener_data.username,
            email=listener_data.email,
            password=listener_data.password,
            image_url=listener_data.image_url,
            user_type="listener"
        )
        self.session.add(new_listener)
        await self.session.commit()
        await self.session.refresh(new_listener)
        return await self.get_by_id(new_listener.id)

    async def get_all(self) -> List[Listener]:
        query = select(Listener).options(selectinload(Listener.subscription))
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, listener_id: int) -> Optional[Listener]:
        query = select(Listener).where(Listener.id == listener_id).options(
            selectinload(Listener.subscription)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_email(self, email: str) -> Optional[Listener]:
        query = select(Listener).where(Listener.email == email).options(
            selectinload(Listener.subscription)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_username(self, username: str) -> Optional[Listener]:
        query = select(Listener).where(Listener.username == username).options(
            selectinload(Listener.subscription)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, user_name: str) -> List[Listener]:
        query = select(Listener).where(Listener.user_name.ilike(f"%{user_name}%")).options(
            selectinload(Listener.subscription)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_listeners_with_active_subscription(self) -> List[Listener]:
        query = (
            select(Listener)
            .join(SubscriptionModel, Listener.subscription)
            .where(SubscriptionModel.end_date > datetime.utcnow())
            .options(selectinload(Listener.subscription))
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_listeners_without_subscription(self) -> List[Listener]:
        query = select(Listener).where(
            Listener.subscription == None
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_listeners_with_expired_subscription(self) -> List[Listener]:
        query = (
            select(Listener)
            .join(SubscriptionModel, Listener.subscription)
            .where(
                and_(
                    SubscriptionModel.end_date <= datetime.utcnow(),
                    SubscriptionModel.end_date.isnot(None)
                )
            )
            .options(selectinload(Listener.subscription))
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def update(self, listener_id: int, listener_data: ListenerSchema) -> Optional[Listener]:
        listener_query = select(Listener).where(Listener.id == listener_id)
        result = await self.session.execute(listener_query)
        listener = result.scalar_one_or_none()
        
        if not listener:
            return None
        
        if listener_data.user_name is not None:
            listener.user_name = listener_data.user_name
        if listener_data.username is not None:
            listener.username = listener_data.username
        if listener_data.email is not None:
            listener.email = listener_data.email
        if listener_data.password is not None:
            listener.password = listener_data.password
        if listener_data.image_url is not None:
            listener.image_url = listener_data.image_url
        
        await self.session.commit()
        return await self.get_by_id(listener_id)

    async def delete(self, listener_id: int) -> bool:
        listener_query = select(Listener).where(Listener.id == listener_id)
        result = await self.session.execute(listener_query)
        listener = result.scalar_one_or_none()
        
        if not listener:
            return False
        
        await self.session.delete(listener)
        await self.session.commit()
        return True