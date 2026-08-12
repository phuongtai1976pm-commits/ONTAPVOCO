import json
import re

def to_ts_code(obj_list):
    res = json.dumps(obj_list, ensure_ascii=False, indent=2)
    # Convert JSON keys to JS object properties where appropriate
    return res

print("Helper ready")
