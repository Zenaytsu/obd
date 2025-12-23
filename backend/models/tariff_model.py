from typing import Optional, List
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class TariffModel(Base):
    __tablename__ = "tariffs"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    tariff_name: Mapped[str] = mapped_column()
    price: Mapped[float] = mapped_column()
    description: Mapped[Optional[str]] = mapped_column()
    
    subscriptions: Mapped[List["SubscriptionModel"]] = relationship(
        back_populates="tariff",
        cascade="all, delete-orphan"
    )