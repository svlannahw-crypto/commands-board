"""Собирает commands.js из commands.json.

Запуск:  py build.py   (или python build.py)
После правки commands.json запустите скрипт снова и обновите страницу в браузере.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE / "commands.json"
DST = HERE / "commands.js"


def main() -> None:
    data = json.loads(SRC.read_text(encoding="utf-8"))
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    DST.write_text(
        "// Генерируется из commands.json скриптом build.py. Не правьте вручную.\n"
        "window.COMMANDS_BOARD_DATA = " + payload + ";\n",
        encoding="utf-8",
    )
    print(f"commands.js собран: {len(data['commands'])} команд, {len(data['recipes'])} рецептов.")


if __name__ == "__main__":
    main()
