from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Dict, Any, List

router = APIRouter()

class WorkflowDefinition(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]
    viewport: Dict[str, Any]

@router.post("/")
def save_workflow(definition: WorkflowDefinition):
    # In a real app, save to DB
    return {"status": "success", "message": "Workflow saved (mock)"}

@router.post("/execute")
def execute_workflow(definition: WorkflowDefinition):
    # In a real app, send to Celery
    from app.core.workflow_engine import WorkflowEngine
    try:
        # Find trigger node
        trigger = next((n for n in definition.nodes if n["type"] in ["webhook_trigger", "manual_trigger"]), None)
        if not trigger:
            raise HTTPException(status_code=400, detail="No trigger node found")
            
        engine = WorkflowEngine(definition.model_dump())
        results = engine.execute_from_node(trigger["id"], {"manual_input": {}})
        return {"status": "success", "results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
