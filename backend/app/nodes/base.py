from abc import ABC, abstractmethod
from typing import Any, Dict, Optional

class BaseNode(ABC):
    """Base class for all workflow nodes."""
    
    def __init__(self, node_id: str, name: str, config: Dict[str, Any]):
        self.node_id = node_id
        self.name = name
        self.config = config

    @abstractmethod
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        """Execute the node logic."""
        pass

class TriggerNode(BaseNode):
    """Base class for trigger nodes. Triggers start a workflow."""
    pass

class ActionNode(BaseNode):
    """Base class for action nodes. Actions perform tasks."""
    pass
