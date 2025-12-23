from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from schemas.subscription_schema import SubscriptionSchema
from repositories.subscription_repository import SubscriptionRepository
from database import get_session
from datetime import datetime

router = APIRouter(
    prefix="/subscriptions",
    tags=["subscriptions"]
)

async def get_subscription_repository(session: AsyncSession = Depends(get_session)):
    return SubscriptionRepository(session)

@router.post("/", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_subscription(
    subscription_data: SubscriptionSchema,
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    try:
        subscription = await repository.create(subscription_data)
        return {
            "message": "Подписка успешно создана",
            "subscription_id": subscription.id,
            "listener_id": subscription.listener_id,
            "tariff_id": subscription.tariff_id,
            "start_date": subscription.start_date.isoformat(),
            "end_date": subscription.end_date.isoformat() if subscription.end_date else None
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при создании подписки: {str(e)}"
        )

@router.post("/activate", response_model=dict, status_code=status.HTTP_201_CREATED)
async def activate_subscription(
    listener_id: int,
    tariff_id: int,
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    try:
        subscription = await repository.activate_subscription(listener_id, tariff_id)
        if not subscription:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="У пользователя уже есть активная подписка или тариф не найден"
            )
        
        return {
            "message": "Подписка успешно активирована",
            "subscription_id": subscription.id,
            "listener_id": subscription.listener_id,
            "tariff_id": subscription.tariff_id,
            "start_date": subscription.start_date.isoformat(),
            "end_date": subscription.end_date.isoformat()
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при активации подписки: {str(e)}"
        )

@router.put("/{subscription_id}/cancel", response_model=dict)
async def cancel_subscription(
    subscription_id: int,
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    try:
        success = await repository.cancel_subscription(subscription_id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Подписка с ID {subscription_id} не найдена"
            )
        
        return {
            "message": "Подписка успешно отменена",
            "subscription_id": subscription_id,
            "cancelled_at": datetime.utcnow().isoformat()
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при отмене подписки: {str(e)}"
        )

@router.put("/{subscription_id}/renew", response_model=dict)
async def renew_subscription(
    subscription_id: int,
    months: int = Query(1, ge=1, le=12, description="Количество месяцев для продления"),
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    try:
        subscription = await repository.renew_subscription(subscription_id, months)
        if not subscription:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Подписка с ID {subscription_id} не найдена"
            )
        
        return {
            "message": "Подписка успешно продлена",
            "subscription_id": subscription.id,
            "new_end_date": subscription.end_date.isoformat(),
            "months_added": months
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при продлении подписки: {str(e)}"
        )

@router.get("/", response_model=List[dict])
async def get_all_subscriptions(
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    try:
        subscriptions = await repository.get_all()
        return [
            {
                "id": sub.id,
                "listener": {
                    "id": sub.listener.id,
                    "user_name": sub.listener.user_name,
                    "email": sub.listener.email
                } if sub.listener else None,
                "tariff": {
                    "id": sub.tariff.id,
                    "tariff_name": sub.tariff.tariff_name,
                    "price": sub.tariff.price
                } if sub.tariff else None,
                "start_date": sub.start_date.isoformat() if sub.start_date else None,
                "end_date": sub.end_date.isoformat() if sub.end_date else None,
                "is_active": sub.end_date > datetime.utcnow() if sub.end_date else False
            }
            for sub in subscriptions
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении подписок: {str(e)}"
        )

@router.get("/active", response_model=List[dict])
async def get_active_subscriptions(
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    try:
        subscriptions = await repository.get_active_subscriptions()
        return [
            {
                "id": sub.id,
                "listener": {
                    "id": sub.listener.id,
                    "user_name": sub.listener.user_name,
                    "email": sub.listener.email
                } if sub.listener else None,
                "tariff": {
                    "id": sub.tariff.id,
                    "tariff_name": sub.tariff.tariff_name,
                    "price": sub.tariff.price
                } if sub.tariff else None,
                "start_date": sub.start_date.isoformat() if sub.start_date else None,
                "end_date": sub.end_date.isoformat() if sub.end_date else None,
                "days_remaining": (sub.end_date - datetime.utcnow()).days if sub.end_date else 0
            }
            for sub in subscriptions
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при получении активных подписок: {str(e)}"
        )

@router.get("/{subscription_id}", response_model=dict)
async def get_subscription_by_id(
    subscription_id: int,
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    subscription = await repository.get_by_id(subscription_id)
    if not subscription:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Подписка с ID {subscription_id} не найдена"
        )
    
    return {
        "id": subscription.id,
        "listener": {
            "id": subscription.listener.id,
            "user_name": subscription.listener.user_name,
            "email": subscription.listener.email
        } if subscription.listener else None,
        "tariff": {
            "id": subscription.tariff.id,
            "tariff_name": subscription.tariff.tariff_name,
            "price": subscription.tariff.price,
            "description": subscription.tariff.description
        } if subscription.tariff else None,
        "start_date": subscription.start_date.isoformat() if subscription.start_date else None,
        "end_date": subscription.end_date.isoformat() if subscription.end_date else None,
        "is_active": subscription.end_date > datetime.utcnow() if subscription.end_date else False
    }

@router.get("/listener/{listener_id}", response_model=dict)
async def get_subscription_by_listener(
    listener_id: int,
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    subscription = await repository.get_by_listener(listener_id)
    if not subscription:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Подписка для слушателя с ID {listener_id} не найдена"
        )
    
    return {
        "id": subscription.id,
        "tariff": {
            "id": subscription.tariff.id,
            "tariff_name": subscription.tariff.tariff_name,
            "price": subscription.tariff.price
        } if subscription.tariff else None,
        "start_date": subscription.start_date.isoformat() if subscription.start_date else None,
        "end_date": subscription.end_date.isoformat() if subscription.end_date else None,
        "is_active": subscription.end_date > datetime.utcnow() if subscription.end_date else False
    }

@router.put("/{subscription_id}", response_model=dict)
async def update_subscription(
    subscription_id: int,
    subscription_data: SubscriptionSchema,
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    existing_subscription = await repository.get_by_id(subscription_id)
    if not existing_subscription:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Подписка с ID {subscription_id} не найдена"
        )
    
    try:
        updated_subscription = await repository.update(subscription_id, subscription_data)
        return {
            "message": "Подписка успешно обновлена",
            "subscription_id": updated_subscription.id,
            "listener_id": updated_subscription.listener_id,
            "tariff_id": updated_subscription.tariff_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при обновлении подписки: {str(e)}"
        )

@router.delete("/{subscription_id}", response_model=dict)
async def delete_subscription(
    subscription_id: int,
    repository: SubscriptionRepository = Depends(get_subscription_repository)
):
    existing_subscription = await repository.get_by_id(subscription_id)
    if not existing_subscription:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Подписка с ID {subscription_id} не найдена"
        )
    
    try:
        await repository.delete(subscription_id)
        return {
            "message": "Подписка успешно удалена",
            "subscription_id": subscription_id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Ошибка при удалении подписки: {str(e)}"
        )