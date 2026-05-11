# Placeholder for celery tasks
from app.core.celery_app import celery_app

@celery_app.task(name="dummy_task")
def dummy_task(data: dict):
    return {"status": "success", "data": data}
