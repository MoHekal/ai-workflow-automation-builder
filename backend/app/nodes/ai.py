import os
from typing import Any, Dict
from openai import OpenAI
import httpx
from app.nodes.base import ActionNode

class OpenAIAction(ActionNode):
    """Executes a prompt against OpenAI."""
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        api_key = self.config.get("api_key", os.getenv("OPENAI_API_KEY"))
        prompt = self.config.get("prompt", "Hello")
        model = self.config.get("model", "gpt-3.5-turbo")
        
        # Simple string replacement for inputs in the prompt
        for k, v in inputs.items():
            prompt = prompt.replace(f"{{{{{k}}}}}", str(v))
            
        try:
            client = OpenAI(api_key=api_key)
            response = client.chat.completions.create(
                model=model,
                messages=[{"role": "user", "content": prompt}]
            )
            return {"response": response.choices[0].message.content}
        except Exception as e:
            return {"error": str(e)}

class OllamaAction(ActionNode):
    """Executes a prompt against a local Ollama instance."""
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        url = self.config.get("url", "http://localhost:11434/api/generate")
        prompt = self.config.get("prompt", "Hello")
        model = self.config.get("model", "llama3")
        
        for k, v in inputs.items():
            prompt = prompt.replace(f"{{{{{k}}}}}", str(v))
            
        try:
            with httpx.Client() as client:
                response = client.post(url, json={"model": model, "prompt": prompt, "stream": False})
                response.raise_for_status()
                return {"response": response.json().get("response")}
        except Exception as e:
            return {"error": str(e)}

class ClassifyTextAction(OpenAIAction):
    """Classifies text using AI."""
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        categories = self.config.get("categories", "Positive, Negative, Neutral")
        text = self.config.get("text", inputs.get("text", ""))
        self.config["prompt"] = f"Classify the following text into one of these categories: {categories}.\nText: {text}\nCategory:"
        return super().execute(inputs)

class AI_ExtractDataAction(OpenAIAction):
    """Extracts structured JSON from text."""
    def execute(self, inputs: Dict[str, Any]) -> Dict[str, Any]:
        schema = self.config.get("schema", "{}")
        text = self.config.get("text", inputs.get("text", ""))
        self.config["prompt"] = f"Extract information from the text and return it as JSON matching this schema: {schema}\nText: {text}"
        self.config["model"] = "gpt-3.5-turbo-1106" # Model that supports JSON mode
        
        # Use a modified implementation since base only does simple text
        api_key = self.config.get("api_key", os.getenv("OPENAI_API_KEY"))
        try:
            client = OpenAI(api_key=api_key)
            response = client.chat.completions.create(
                model=self.config["model"],
                response_format={ "type": "json_object" },
                messages=[{"role": "user", "content": self.config["prompt"]}]
            )
            import json
            return {"extracted_data": json.loads(response.choices[0].message.content)}
        except Exception as e:
            return {"error": str(e)}
