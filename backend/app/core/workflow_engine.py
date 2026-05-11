from typing import Dict, Any, List
import logging

from app.nodes.triggers import WebhookTrigger, ManualTrigger
from app.nodes.actions import HTTPRequestAction, ExtractDataAction, SlackNotificationAction
from app.nodes.ai import OpenAIAction, OllamaAction, ClassifyTextAction, AI_ExtractDataAction

logger = logging.getLogger(__name__)

NODE_REGISTRY = {
    "webhook_trigger": WebhookTrigger,
    "manual_trigger": ManualTrigger,
    "http_request": HTTPRequestAction,
    "extract_data": ExtractDataAction,
    "slack_notification": SlackNotificationAction,
    "openai": OpenAIAction,
    "ollama": OllamaAction,
    "ai_classify": ClassifyTextAction,
    "ai_extract": AI_ExtractDataAction,
}

class WorkflowEngine:
    """Executes a workflow definition."""
    
    def __init__(self, definition: Dict[str, Any]):
        self.definition = definition
        self.nodes = definition.get("nodes", [])
        self.edges = definition.get("edges", [])
        
    def _instantiate_node(self, node_data: Dict[str, Any]):
        node_type = node_data.get("type")
        node_class = NODE_REGISTRY.get(node_type)
        if not node_class:
            raise ValueError(f"Unknown node type: {node_type}")
        return node_class(
            node_id=node_data["id"],
            name=node_data.get("name", node_type),
            config=node_data.get("data", {})
        )

    def execute_from_node(self, start_node_id: str, initial_inputs: Dict[str, Any]) -> Dict[str, Any]:
        """
        Executes the workflow starting from a specific node.
        For a production system, this should push tasks to Celery.
        This is a simplified synchronous executor.
        """
        execution_state = {start_node_id: initial_inputs}
        queue = [start_node_id]
        
        results = {}

        while queue:
            current_id = queue.pop(0)
            
            # Find node data
            node_data = next((n for n in self.nodes if n["id"] == current_id), None)
            if not node_data:
                continue
                
            try:
                node_instance = self._instantiate_node(node_data)
                
                # In a real system, we'd map outputs from previous nodes into the inputs of this node
                # based on edge definitions and data mapping configurations.
                # For simplicity, we just pass the execution state from the parent.
                node_inputs = execution_state.get(current_id, {})
                
                output = node_instance.execute(node_inputs)
                results[current_id] = {"status": "success", "output": output}
                
                # Find children and queue them
                children_edges = [e for e in self.edges if e["source"] == current_id]
                for edge in children_edges:
                    target_id = edge["target"]
                    queue.append(target_id)
                    # Pass output to child's input state
                    execution_state[target_id] = output
                    
            except Exception as e:
                logger.error(f"Error executing node {current_id}: {e}")
                results[current_id] = {"status": "error", "error": str(e)}
                break # Stop execution on error
                
        return results
