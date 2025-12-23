from pathlib import Path
from typing import Optional

class TemplateLoader:
    def __init__(self, templates_dir: str = "templates/reports"):
        self.templates_dir = Path(templates_dir)
        
    def load_template(self, template_name: str) -> Optional[str]:
        """Загрузить шаблон из файла"""
        template_path = self.templates_dir / f"{template_name}_template.txt"
        
        if not template_path.exists():
            # Попробовать без суффикса _template
            template_path = self.templates_dir / f"{template_name}.txt"
            
        if not template_path.exists():
            return None
            
        try:
            with open(template_path, 'r', encoding='utf-8') as f:
                return f.read()
        except Exception as e:
            print(f"Error loading template {template_name}: {e}")
            return None
    
    def render_template(self, template_name: str, **kwargs) -> Optional[str]:
        """Загрузить и отрендерить шаблон"""
        template = self.load_template(template_name)
        if not template:
            return None
            
        try:
            return template.format(**kwargs)
        except KeyError as e:
            print(f"Missing key in template {template_name}: {e}")
            return None
        except Exception as e:
            print(f"Error rendering template {template_name}: {e}")
            return None