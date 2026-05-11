import httpx
from typing import Any, Dict
from app.nodes.base import ActionNode

class HTTPRequestAction(ActionNode):
    """Makes an HTTP request."""
    
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        url = self.config.get("url")
        method = self.config.get("method", "GET")
        headers = self.config.get("headers", {})
        body = self.config.get("body") # Should ideally be formatted with inputs
        
        # Real implementation would replace variables in url/body with inputs
        
        try:
            with httpx.Client() as client:
                response = client.request(method, url, headers=headers, json=body)
                response.raise_for_status()
                return {"status": response.status_code, "data": response.json()}
        except Exception as e:
            return {"error": str(e)}

class ExtractDataAction(ActionNode):
    """Placeholder for extraction action"""
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        # Will be implemented in Phase 3
        return {"extracted": {}}

class SlackNotificationAction(ActionNode):
    """Sends a message to a Slack webhook."""
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        webhook_url = self.config.get("webhook_url")
        message = self.config.get("message", "Workflow completed")
        
        for k, v in inputs.items():
            message = message.replace(f"{{{{{k}}}}}", str(v))
            
        try:
            with httpx.Client() as client:
                response = client.post(webhook_url, json={"text": message})
                response.raise_for_status()
                return {"status": "success"}
        except Exception as e:
            return {"error": str(e)}
