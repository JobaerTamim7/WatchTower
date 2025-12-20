import json
from typing import Set,List
from pathlib import Path


DB_NAME_JSON_PATH = Path(__file__).resolve().parents[0] / "db_names.json"

def check_db(name: str):
    name = name+".db"
    try:
        with open(DB_NAME_JSON_PATH, "r") as f:
            content = json.load(f)
            db_names: Set[str] = set(content.get("db_names", []))

        return name in db_names
    except Exception as e:
        print(f"Error reading {DB_NAME_JSON_PATH}: {e}")
        return False
        

def add_db_name(name: str):
    name = name+".db"
    try:
        with open(DB_NAME_JSON_PATH, "r") as f:
            db_names : Set[str] = set(json.load(f).get("db_names", []))
            db_names.add(name)

        with open(DB_NAME_JSON_PATH, "w") as f:
            json.dump({"db_names": list(db_names)}, f, indent=4)

    except Exception as e:
        print(f"Error writing to {DB_NAME_JSON_PATH}: {e}")


def remove_db_name(name: str):
    name = name+".db"
    try:
        with open(DB_NAME_JSON_PATH, "r") as f:
            db_names : Set[str] = set(json.load(f).get("db_names", []))
            db_names.remove(name)

        with open(DB_NAME_JSON_PATH, "w") as f:
            json.dump({"db_names": list(db_names)}, f, indent=4)

    except Exception as e:
        print(f"Error writing to {DB_NAME_JSON_PATH}: {e}")

def list_db_names() -> List[str]:
    try:
        with open(DB_NAME_JSON_PATH, "r") as f:
            db_names : Set[str] = set(json.load(f).get("db_names", []))
            return list(db_names)
    except Exception as e:
        print(f"Error reading {DB_NAME_JSON_PATH}: {e}")
        return []