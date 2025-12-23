from pydantic import BaseModel, ConfigDict
from datetime import date

class SubscriptionSchema(BaseModel):
    tariff_type: str
    duration: int
    start_date: date
    end_date: date
    model_config = ConfigDict(extra="forbid")