from typing import Any, Dict
from app.nodes.base import TriggerNode

class WebhookTrigger(TriggerNode):
    """Triggered by an incoming HTTP webhook."""
    
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        # Webhook trigger simply passes its inputs (the payload) as outputs
        return {
            "payload": inputs.get("payload", {}),
            "headers": inputs.get("headers", {})
        }

class ManualTrigger(TriggerNode):
    """Triggered manually from the UI."""

    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        return {"manual_input": inputs.get("manual_input", {})}
