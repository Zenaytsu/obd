from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from models.tariff_model import TariffModel
from schemas.tariff_schema import TariffSchema

class TariffRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def create(self, tariff_data: TariffSchema) -> TariffModel:
        new_tariff = TariffModel(
            tariff_name=tariff_data.tariff_name,
            price=tariff_data.price,
            description=tariff_data.description
        )
        self.session.add(new_tariff)
        await self.session.commit()
        await self.session.refresh(new_tariff)
        return new_tariff

    async def get_all(self) -> List[TariffModel]:
        query = select(TariffModel)
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_id(self, tariff_id: int) -> Optional[TariffModel]:
        query = select(TariffModel).where(TariffModel.id == tariff_id)
        result = await self.session.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_name(self, tariff_name: str) -> List[TariffModel]:
        query = select(TariffModel).where(TariffModel.tariff_name.ilike(f"%{tariff_name}%"))
        result = await self.session.execute(query)
        return result.scalars().all()

    async def update(self, tariff_id: int, tariff_data: TariffSchema) -> Optional[TariffModel]:
        tariff_query = select(TariffModel).where(TariffModel.id == tariff_id)
        result = await self.session.execute(tariff_query)
        tariff = result.scalar_one_or_none()
        
        if not tariff:
            return None
        
        if tariff_data.tariff_name is not None:
            tariff.tariff_name = tariff_data.tariff_name
        if tariff_data.price is not None:
            tariff.price = tariff_data.price
        if tariff_data.description is not None:
            tariff.description = tariff_data.description
        
        await self.session.commit()
        await self.session.refresh(tariff)
        return tariff

    async def delete(self, tariff_id: int) -> bool:
        tariff_query = select(TariffModel).where(TariffModel.id == tariff_id)
        result = await self.session.execute(tariff_query)
        tariff = result.scalar_one_or_none()
        
        if not tariff:
            return False
        
        await self.session.delete(tariff)
        await self.session.commit()
        return True