from pydantic import BaseModel, ConfigDict
from typing import Optional

class TariffSchema(BaseModel):
    tariff_name: str
    price: float
    description: Optional[str] = None
    model_config = ConfigDict(extra="forbid")