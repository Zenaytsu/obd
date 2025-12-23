from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime, timedelta
from models.subscription_model import SubscriptionModel
from models.tariff_model import TariffModel
from schemas.subscription_schema import SubscriptionSchema

class SubscriptionRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, subscription_data: SubscriptionSchema) -> SubscriptionModel:
        new_subscription = SubscriptionModel(
            listener_id=subscription_data.listener_id,
            tariff_id=subscription_data.tariff_id,
            start_date=subscription_data.start_date,
            end_date=subscription_data.end_date
        )
        self.session.add(new_subscription)
        await self.session.commit()
        await self.session.refresh(new_subscription)
        return await self.get_by_id(new_subscription.id)

    async def get_all(self) -> List[SubscriptionModel]:
        query = select(SubscriptionModel).options(
            selectinload(SubscriptionModel.listener),
            selectinload(SubscriptionModel.tariff)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, subscription_id: int) -> Optional[SubscriptionModel]:
        query = select(SubscriptionModel).where(SubscriptionModel.id == subscription_id).options(
            selectinload(SubscriptionModel.listener),
            selectinload(SubscriptionModel.tariff)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()

    async def get_by_listener(self, listener_id: int) -> Optional[SubscriptionModel]:
        query = select(SubscriptionModel).where(
            SubscriptionModel.listener_id == listener_id
        ).options(
            selectinload(SubscriptionModel.tariff)
        )
        result = await self.session.execute(query)
        return result.scalar_one_or_none()

    async def activate_subscription(self, listener_id: int, tariff_id: int) -> Optional[SubscriptionModel]:
        # Проверяем, есть ли уже активная подписка
        existing = await self.get_by_listener(listener_id)
        if existing:
            # Если есть активная подписка, нельзя создать новую
            return None
        
        # Получаем тариф для определения длительности
        tariff_query = select(TariffModel).where(TariffModel.id == tariff_id)
        result = await self.session.execute(tariff_query)
        tariff = result.scalar_one_or_none()
        
        if not tariff:
            return None
        
        # Определяем длительность подписки на основе тарифа
        duration_days = 30  # по умолчанию 30 дней
        
        # Можно добавить логику определения длительности на основе названия тарифа
        if "год" in tariff.tariff_name.lower():
            duration_days = 365
        elif "месяц" in tariff.tariff_name.lower():
            duration_days = 30
        elif "неделя" in tariff.tariff_name.lower():
            duration_days = 7
        
        new_subscription = SubscriptionModel(
            listener_id=listener_id,
            tariff_id=tariff_id,
            start_date=datetime.utcnow(),
            end_date=datetime.utcnow() + timedelta(days=duration_days)
        )
        
        self.session.add(new_subscription)
        await self.session.commit()
        return await self.get_by_id(new_subscription.id)

    async def cancel_subscription(self, subscription_id: int) -> bool:
        subscription_query = select(SubscriptionModel).where(SubscriptionModel.id == subscription_id)
        result = await self.session.execute(subscription_query)
        subscription = result.scalar_one_or_none()
        
        if not subscription:
            return False
        
        # Устанавливаем дату окончания как текущую (досрочное завершение)
        subscription.end_date = datetime.utcnow()
        await self.session.commit()
        return True

    async def renew_subscription(self, subscription_id: int, months: int = 1) -> Optional[SubscriptionModel]:
        subscription_query = select(SubscriptionModel).where(SubscriptionModel.id == subscription_id)
        result = await self.session.execute(subscription_query)
        subscription = result.scalar_one_or_none()
        
        if not subscription:
            return None
        
        # Проверяем, истекла ли текущая подписка
        now = datetime.utcnow()
        
        if subscription.end_date < now:
            # Если подписка истекла, начинаем заново с текущей даты
            subscription.start_date = now
            subscription.end_date = now + timedelta(days=30 * months)
        else:
            # Если подписка еще активна, продлеваем с даты окончания
            subscription.end_date = subscription.end_date + timedelta(days=30 * months)
        
        await self.session.commit()
        return await self.get_by_id(subscription_id)

    async def get_active_subscriptions(self) -> List[SubscriptionModel]:
        query = select(SubscriptionModel).where(
            SubscriptionModel.end_date > datetime.utcnow()
        ).options(
            selectinload(SubscriptionModel.listener),
            selectinload(SubscriptionModel.tariff)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_expired_subscriptions(self) -> List[SubscriptionModel]:
        query = select(SubscriptionModel).where(
            SubscriptionModel.end_date <= datetime.utcnow()
        ).options(
            selectinload(SubscriptionModel.listener),
            selectinload(SubscriptionModel.tariff)
        )
        result = await self.session.execute(query)
        return result.scalars().all()

    async def update(self, subscription_id: int, subscription_data: SubscriptionSchema) -> Optional[SubscriptionModel]:
        subscription_query = select(SubscriptionModel).where(SubscriptionModel.id == subscription_id)
        result = await self.session.execute(subscription_query)
        subscription = result.scalar_one_or_none()
        
        if not subscription:
            return None
        
        subscription.listener_id = subscription_data.listener_id
        subscription.tariff_id = subscription_data.tariff_id
        subscription.start_date = subscription_data.start_date
        subscription.end_date = subscription_data.end_date
        
        await self.session.commit()
        return await self.get_by_id(subscription_id)

    async def delete(self, subscription_id: int) -> bool:
        subscription_query = select(SubscriptionModel).where(SubscriptionModel.id == subscription_id)
        result = await self.session.execute(subscription_query)
        subscription = result.scalar_one_or_none()
        
        if not subscription:
            return False
        
        await self.session.delete(subscription)
        await self.session.commit()
        return True