// Генерируется из commands.json скриптом build.py. Не правьте вручную.
window.COMMANDS_BOARD_DATA = {
  "meta": {
    "title": "Команд-борд",
    "subtitle": "Команды терминала Windows из конспектов курса «Вайб-кодинг на китайских нейросетях»",
    "updated": "2026-12-14",
    "source": "13 конспектов: KV1 (бонус Git/GitHub), KVa01–KVa02, KVb01–KVb03, KVc01–KVc03, KVd01–KVd04"
  },
  "categories": [
    {
      "id": "tools",
      "title": "Инструменты",
      "icon": "🔧",
      "description": "Проверка и установка Git, Python, Node.js, Docker"
    },
    {
      "id": "git",
      "title": "Git и GitHub",
      "icon": "🌿",
      "description": "Репозитории, коммиты, история, отправка на GitHub"
    },
    {
      "id": "files",
      "title": "Папки и скрипты",
      "icon": "📁",
      "description": "Переходы по папкам, копирование, запуск .py"
    },
    {
      "id": "server",
      "title": "Серверы и предпросмотр",
      "icon": "🌐",
      "description": "Локальный сервер, запуск приложений, остановка"
    },
    {
      "id": "tests",
      "title": "Тесты и проверки",
      "icon": "✅",
      "description": "Автотесты и проверки прав доступа"
    },
    {
      "id": "deploy",
      "title": "Публикация и Docker",
      "icon": "🚀",
      "description": "Netlify, docker compose, обновление на сервере"
    },
    {
      "id": "smtp",
      "title": "Почта (setx)",
      "icon": "✉️",
      "description": "Переменные окружения SMTP в PowerShell"
    },
    {
      "id": "chat",
      "title": "Чат и настройки",
      "icon": "💬",
      "description": "Строки для чата и полей настроек (не терминал)",
      "notTerminal": true
    }
  ],
  "commands": [
    {
      "id": "git-version",
      "cmd": "git --version",
      "purpose": "Проверить, что Git установлен, и увидеть его версию (ожидается строка вида «git version 2.42.0»).",
      "context": "Проверка установки Git",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "py-list",
      "cmd": "py --list",
      "purpose": "Показать список установленных версий Python.",
      "context": "Проверка Python",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KVa01. Быстрый старт",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "py-version",
      "cmd": "py -3.14 --version",
      "purpose": "Убедиться, что доступна именно версия Python 3.14.",
      "context": "Проверка Python",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KVa01. Быстрый старт",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "py-version-short",
      "cmd": "py --version",
      "purpose": "Проверить, что Python вообще запускается, если скрипт не работает.",
      "context": "Диагностика запуска",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "python-version",
      "cmd": "python --version",
      "purpose": "Проверить наличие Python перед первым запуском проекта.",
      "context": "Проверка инструментов",
      "category": "tools",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "python",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "py-install",
      "cmd": "py install 3.14",
      "purpose": "Установить Python 3.14 через Python Install Manager.",
      "context": "Установка Python",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KVa01. Быстрый старт",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "установка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "pymanager-install",
      "cmd": "pymanager install 3.14",
      "purpose": "Альтернатива «py install 3.14», если команда py пытается открыть файл с именем install.",
      "context": "Установка Python",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KVa01. Быстрый старт",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "установка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "node-version",
      "cmd": "node --version",
      "purpose": "Проверить версию Node.js (нужен для npm и MCP-серверов).",
      "context": "Проверка Node.js и npm",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KVa01. Быстрый старт",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "node",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "npm-version",
      "cmd": "npm.cmd --version",
      "purpose": "Проверить npm через сценарий .cmd, если PowerShell подхватывает npm.ps1 и ругается.",
      "context": "Проверка Node.js и npm",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KVa01. Быстрый старт",
      "shells": [
        "powershell"
      ],
      "tags": [
        "npm",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "docker-version",
      "cmd": "docker --version",
      "purpose": "Проверить установку Docker Desktop в новом терминале.",
      "context": "Проверка Docker",
      "category": "tools",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "docker",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "get-location",
      "cmd": "Get-Location",
      "purpose": "Показать текущую папку (аналог pwd в PowerShell).",
      "context": "Проверка перед запуском сервера",
      "category": "tools",
      "module": "Модуль 2",
      "lesson": "KVb01. Лендинг услуги или проекта",
      "shells": [
        "powershell"
      ],
      "tags": [
        "навигация"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "get-childitem",
      "cmd": "Get-ChildItem",
      "purpose": "Посмотреть файлы текущей папки (аналог ls).",
      "context": "Проверка перед запуском сервера",
      "category": "tools",
      "module": "Модуль 2",
      "lesson": "KVb01. Лендинг услуги или проекта",
      "shells": [
        "powershell"
      ],
      "tags": [
        "навигация"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "clear",
      "cmd": "clear",
      "purpose": "Очистить экран терминала, например перед просмотром git log.",
      "context": "Просмотр истории",
      "category": "tools",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "терминал"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-config-name",
      "cmd": "git config --global user.name \"<НИКНЕЙМ>\"",
      "purpose": "Задать имя автора, которым Git будет подписывать каждый коммит.",
      "context": "Первичная настройка Git",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "настройка"
      ],
      "warnings": [],
      "placeholders": [
        "<НИКНЕЙМ>"
      ]
    },
    {
      "id": "git-config-email",
      "cmd": "git config --global user.email \"<EMAIL>\"",
      "purpose": "Задать электронную почту автора для истории коммитов.",
      "context": "Первичная настройка Git",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "настройка"
      ],
      "warnings": [],
      "placeholders": [
        "<EMAIL>"
      ]
    },
    {
      "id": "git-config-list",
      "cmd": "git config --global --list",
      "purpose": "Проверить, что имя и почта сохранились в настройках.",
      "context": "Первичная настройка Git",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-config-local-name",
      "cmd": "git config user.name \"<ИМЯ>\"",
      "purpose": "Задать имя автора коммита только в текущем учебном репозитории.",
      "context": "Учебный репозиторий (если Git просит автора)",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "настройка"
      ],
      "warnings": [],
      "placeholders": [
        "<ИМЯ>"
      ]
    },
    {
      "id": "git-config-local-email",
      "cmd": "git config user.email \"<ПОЧТА>\"",
      "purpose": "Задать адрес автора коммита только в текущем учебном репозитории.",
      "context": "Учебный репозиторий (если Git просит автора)",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "настройка"
      ],
      "warnings": [],
      "placeholders": [
        "<ПОЧТА>"
      ]
    },
    {
      "id": "git-init",
      "cmd": "git init",
      "purpose": "Создать локальный репозиторий в текущей папке (появится скрытая папка .git).",
      "context": "Создание первого репозитория",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "репозиторий"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-init-main",
      "cmd": "git init -b main",
      "purpose": "Создать отдельный учебный репозиторий сразу с веткой main.",
      "context": "Ручные команды из корня нового проекта",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "репозиторий"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-status",
      "cmd": "git status",
      "purpose": "Показать состояние репозитория: какие файлы изменены, какие готовы к коммиту, в каком репозитории работаешь.",
      "context": "Проверка после правок и перед коммитом",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-status-short",
      "cmd": "git status --short",
      "purpose": "Компактный список изменений: M — изменён, ?? — новый файл.",
      "context": "Проверка перед сохранением и после коммитов",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-add-file",
      "cmd": "git add <ФАЙЛ>",
      "purpose": "Добавить конкретный файл в индекс (подготовить к следующему коммиту). Пример: git add main.py.",
      "context": "Подготовка файлов к коммиту",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "коммит"
      ],
      "warnings": [],
      "placeholders": [
        "<ФАЙЛ>"
      ]
    },
    {
      "id": "git-add-dot",
      "cmd": "git add .",
      "purpose": "Добавить все изменённые файлы текущей папки в следующий коммит.",
      "context": "Подготовка всех изменений к коммиту",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "коммит"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-add-one",
      "cmd": "git add -- <ФАЙЛ>",
      "purpose": "Подготовить к коммиту один файл. Пример: git add -- index.html.",
      "context": "Спортцентр: выборочный коммит страницы",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "коммит"
      ],
      "warnings": [],
      "placeholders": [
        "<ФАЙЛ>"
      ]
    },
    {
      "id": "git-add-start",
      "cmd": "git add app.py logic.py web tests README.txt REQUIREMENTS.txt AGENTS.md .gitignore .env.example",
      "purpose": "Подготовить к коммиту только исходники стартовой версии — без runtime, reports, .env, копий и кэша.",
      "context": "Стартовый коммит учебного проекта",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "коммит"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-commit",
      "cmd": "git commit -m \"<СООБЩЕНИЕ>\"",
      "purpose": "Зафиксировать снимок проекта с понятным сообщением. Примеры: git commit -m \"first commit\", git commit -m \"Обновить время открытой тренировки\", git commit -m \"Fix title lower boundary\".",
      "context": "Сохранение изменений",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "коммит"
      ],
      "warnings": [],
      "placeholders": [
        "<СООБЩЕНИЕ>"
      ]
    },
    {
      "id": "git-diff",
      "cmd": "git diff",
      "purpose": "Посмотреть построчно, что именно изменилось в файлах.",
      "context": "Проверка изменений",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-diff-nopager",
      "cmd": "git --no-pager diff",
      "purpose": "Вывести сравнение прямо в терминал без пейджера (удобно в терминале VS Code).",
      "context": "Проверка изменений",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-diff-file",
      "cmd": "git diff -- <ФАЙЛ>",
      "purpose": "Сравнить версии одного файла. Пример: git diff -- index.html, git diff -- logic.py.",
      "context": "Проверка правки перед коммитом",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": [
        "<ФАЙЛ>"
      ]
    },
    {
      "id": "git-diff-staged",
      "cmd": "git diff --staged",
      "purpose": "Показать то, что действительно войдёт в следующий коммит.",
      "context": "Перед коммитом",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-diff-staged-nopager",
      "cmd": "git --no-pager diff --staged",
      "purpose": "То же без пейджера — вывести подготовленное сравнение прямо в терминал.",
      "context": "Перед коммитом",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-diff-cached-names",
      "cmd": "git diff --cached --name-only",
      "purpose": "Проверить состав индекса перед коммитом (какие файлы попадут в коммит).",
      "context": "Перед коммитом стартовой версии",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-log",
      "cmd": "git log",
      "purpose": "Посмотреть историю коммитов: хеш, автор, дата, сообщение.",
      "context": "Просмотр истории",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "история"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-log-oneline",
      "cmd": "git log --oneline -n 3",
      "purpose": "Показать до трёх последних коммитов по одной строке.",
      "context": "Быстрая проверка истории",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "история"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-log-graph",
      "cmd": "git log --oneline --decorate --graph",
      "purpose": "Прочитать историю с метками и SHA-хешами.",
      "context": "Проверка версий и меток",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "история"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-branch-main",
      "cmd": "git branch -M main",
      "purpose": "Создать или переименовать ветку в main перед отправкой на GitHub.",
      "context": "Подключение репозитория к GitHub",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "github"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-remote-add",
      "cmd": "git remote add origin https://github.com/<ЛОГИН>/<РЕПОЗИТОРИЙ>.git",
      "purpose": "Привязать удалённый репозиторий GitHub под именем origin. Ссылку взять из GitHub (кнопка Code → HTTPS).",
      "context": "Подключение к GitHub",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "github"
      ],
      "warnings": [],
      "placeholders": [
        "<ЛОГИН>",
        "<РЕПОЗИТОРИЙ>"
      ]
    },
    {
      "id": "git-push-u",
      "cmd": "git push -u origin main",
      "purpose": "Отправить локальные коммиты на GitHub и связать ветку main с удалённой; дальше можно писать просто git push.",
      "context": "Первая отправка на GitHub",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "github"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-push",
      "cmd": "git push",
      "purpose": "Повторная отправка коммитов на GitHub после первой настройки.",
      "context": "Повторная отправка",
      "category": "git",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "github"
      ],
      "warnings": [
        "На уроке KVd03 публиковать проект и делать git push не нужно — там достаточно локального Git."
      ],
      "placeholders": []
    },
    {
      "id": "git-pull",
      "cmd": "git pull",
      "purpose": "Забрать изменения из GitHub в папку развёрнутого проекта на сервере.",
      "context": "Обновление проекта на VPS",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "сервер"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-tag",
      "cmd": "git tag <ИМЯ-МЕТКИ>",
      "purpose": "Поставить метку версии. Примеры: git tag v0-start (исходная версия), git tag v1-ready (проверенная готовая).",
      "context": "Метки версий",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "версии"
      ],
      "warnings": [],
      "placeholders": [
        "<ИМЯ-МЕТКИ>"
      ]
    },
    {
      "id": "git-rev-parse",
      "cmd": "git rev-parse HEAD",
      "purpose": "Получить полный SHA-хеш текущего коммита (для записи в reports/VERSIONS.txt).",
      "context": "Фиксация версии",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "версии"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "git-revert",
      "cmd": "git revert --no-edit <SHA>",
      "purpose": "Отменить коммит новым коммитом, сохранив историю. Вместо <SHA> — хеш коммита, который нужно отменить.",
      "context": "Отмена правок",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "история"
      ],
      "warnings": [
        "Не выполняй git reset --hard и git clean — в этом курсе они запрещены."
      ],
      "placeholders": [
        "<SHA>"
      ]
    },
    {
      "id": "git-check-ignore",
      "cmd": "git check-ignore -v <ПУТИ>",
      "purpose": "Проверить, какое правило .gitignore исключает каждый путь. Пример: git check-ignore -v .env runtime/tasks.json.",
      "context": "Проверка секретов и правил исключений",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "безопасность"
      ],
      "warnings": [],
      "placeholders": [
        "<ПУТИ>"
      ]
    },
    {
      "id": "git-ls-files",
      "cmd": "git ls-files -- <ПУТИ>",
      "purpose": "Посмотреть, какие файлы уже отслеживаются. Пример: git ls-files -- .env .env.example runtime (нужен только .env.example).",
      "context": "Проверка состава версии",
      "category": "git",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "git",
        "проверка"
      ],
      "warnings": [],
      "placeholders": [
        "<ПУТИ>"
      ]
    },
    {
      "id": "set-location",
      "cmd": "Set-Location -LiteralPath '<ПУТЬ_К_ПАПКЕ>'",
      "purpose": "Перейти в папку проекта в PowerShell. Кавычки и -LiteralPath сохраняют путь с пробелами и кириллицей.",
      "context": "Переход в папку проекта",
      "category": "files",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell"
      ],
      "tags": [
        "навигация"
      ],
      "warnings": [],
      "placeholders": [
        "<ПУТЬ_К_ПАПКЕ>"
      ]
    },
    {
      "id": "cd",
      "cmd": "cd \"<ПУТЬ_К_ПАПКЕ_ПРОЕКТА>\"",
      "purpose": "Универсальный переход в папку проекта; кавычки нужны, если в пути есть пробелы.",
      "context": "Переход в папку проекта",
      "category": "files",
      "module": "Модуль 2",
      "lesson": "KVb01. Лендинг услуги или проекта",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "навигация"
      ],
      "warnings": [],
      "placeholders": [
        "<ПУТЬ_К_ПАПКЕ_ПРОЕКТА>"
      ]
    },
    {
      "id": "copy-item",
      "cmd": "Copy-Item -LiteralPath '<ОТКУДА>' -Destination '<КУДА>'",
      "purpose": "Скопировать файл в другую папку. Пример: Copy-Item -LiteralPath 'C:\\путь\\к\\field-files\\organize.py' -Destination 'C:\\путь\\к\\field-files-conflict\\organize.py'.",
      "context": "Практика с конфликтом имён",
      "category": "files",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell"
      ],
      "tags": [
        "файлы"
      ],
      "warnings": [],
      "placeholders": [
        "<ОТКУДА>",
        "<КУДА>"
      ]
    },
    {
      "id": "py-script",
      "cmd": "py <СКРИПТ>.py",
      "purpose": "Запустить Python-скрипт из папки проекта. Пример: py organize.py.",
      "context": "Запуск программы",
      "category": "files",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "запуск"
      ],
      "warnings": [],
      "placeholders": [
        "<СКРИПТ>"
      ]
    },
    {
      "id": "py-script-version",
      "cmd": "py -V:3.14 <СКРИПТ>.py",
      "purpose": "Запустить скрипт конкретной версией Python 3.14. Пример: py -V:3.14 organize.py.",
      "context": "Запуск программы",
      "category": "files",
      "module": "Модуль 1",
      "lesson": "KVa02. Работа агента с проектом",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "запуск"
      ],
      "warnings": [],
      "placeholders": [
        "<СКРИПТ>"
      ]
    },
    {
      "id": "py-script-args",
      "cmd": "py .\\<СКРИПТ>.py .\\<ПАПКА>\\<ФАЙЛ>.csv",
      "purpose": "Запустить скрипт с аргументом-путём к данным. Пример: py .\\validate_stock.py .\\data\\stock-check.csv.",
      "context": "Запуск отчёта",
      "category": "files",
      "module": "Модуль 2",
      "lesson": "KVb02. Данные и отчётность",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "запуск"
      ],
      "warnings": [
        "Если py не распознаётся, попробуйте python вместо него."
      ],
      "placeholders": [
        "<СКРИПТ>",
        "<ПАПКА>",
        "<ФАЙЛ>"
      ]
    },
    {
      "id": "py-tests",
      "cmd": "py .\\tests\\run_checks.py",
      "purpose": "Запустить набор проверок из папки проекта.",
      "context": "Проверка скрипта",
      "category": "files",
      "module": "Модуль 2",
      "lesson": "KVb02. Данные и отчётность",
      "shells": [
        "powershell"
      ],
      "tags": [
        "python",
        "тесты"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "http-server",
      "cmd": "py -3.14 -m http.server 8000 --bind 127.0.0.1",
      "purpose": "Отдать файлы текущей папки через локальный сервер на порту 8000, доступный только вашему компьютеру. Адрес: http://127.0.0.1:8000.",
      "context": "Локальный запуск страницы",
      "category": "server",
      "module": "Модуль 2",
      "lesson": "KVb01. Лендинг услуги или проекта",
      "shells": [
        "powershell"
      ],
      "tags": [
        "сервер",
        "предпросмотр"
      ],
      "warnings": [
        "Если порт 8000 занят — замените число на 8001 и в команде, и в адресе."
      ],
      "placeholders": []
    },
    {
      "id": "python-server",
      "cmd": "python server.py",
      "purpose": "Запустить локальный сервер портала «Контур» из рабочей папки start (нужен Python 3.10+). При первом запуске просит задать учебный пароль от 10 символов дважды. Адрес: http://127.0.0.1:8775/.",
      "context": "Запуск портала",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "сервер",
        "запуск"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "python-server-port",
      "cmd": "python server.py --port 8776",
      "purpose": "Запустить сервер на свободном порту, если 8775 занят. В адресах заменить 8775 на 8776.",
      "context": "Если порт занят",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "сервер",
        "запуск"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "python-app",
      "cmd": "python app.py",
      "purpose": "Запустить учебное приложение «План на день» из папки с app.py. Адрес: http://127.0.0.1:8765.",
      "context": "Запуск приложения",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "сервер",
        "запуск"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "python-app-datadir",
      "cmd": "python app.py --data-dir runtime/scenario-01",
      "purpose": "Запустить приложение с отдельным каталогом данных для «чистого» сценария проверки (имя каталога новое для каждого прогона).",
      "context": "Чистые данные для отдельного прогона",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "сервер",
        "запуск"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "start-bat",
      "cmd": "start.bat",
      "purpose": "Запустить локальный сервер мини-сервиса заявок двойным щелчком на Windows (файл создаёт агент). Сервер выводит адрес в консоли.",
      "context": "Запуск проекта",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd01. Данные, серверная часть и подключение",
      "shells": [
        "cmd"
      ],
      "tags": [
        "сервер",
        "запуск"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "inbox-bat",
      "cmd": "inbox.bat",
      "purpose": "Запустить сервер для добавленной страницы входящих заявок (адрес вида http://127.0.0.1:8002/inbox).",
      "context": "Запуск проекта",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd01. Данные, серверная часть и подключение",
      "shells": [
        "cmd"
      ],
      "tags": [
        "сервер",
        "запуск"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "zapustit-cmd",
      "cmd": "Запустить.cmd",
      "purpose": "Запустить портал двойным щелчком в Windows как альтернатива команде из терминала.",
      "context": "Запуск портала",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "cmd"
      ],
      "tags": [
        "сервер",
        "запуск"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "ctrl-c",
      "cmd": "Ctrl + C",
      "purpose": "Остановить сервер в окне терминала (перед перезапуском после правки .env или перед копированием папки).",
      "context": "Остановка сервера",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd01–KVd04",
      "shells": [],
      "tags": [
        "сервер",
        "клавиши"
      ],
      "warnings": [],
      "placeholders": [],
      "keys": true
    },
    {
      "id": "project-copy-backup",
      "cmd": "python ../tools/project_copy.py backup --project . --output ../private-backups/copy-01",
      "purpose": "Сделать частную копию проекта (код + .git + runtime). Запускается из папки my-project.",
      "context": "Создание копии",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "копия",
        "безопасность"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "project-copy-verify",
      "cmd": "python ../tools/project_copy.py verify --backup ../private-backups/copy-01",
      "purpose": "Проверить состав копии; ожидается integrity: ok, git_history: true, runtime: true.",
      "context": "Проверка копии",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "копия",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "project-copy-restore",
      "cmd": "python ../tools/project_copy.py restore --backup ../private-backups/copy-01 --output ../restored-project-01",
      "purpose": "Восстановить копию в новую соседнюю папку.",
      "context": "Восстановление из копии",
      "category": "server",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "копия",
        "восстановление"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "python-check-access",
      "cmd": "python check_access.py",
      "purpose": "Прогон автоматических проверок прав доступа учебного сервера (гость, клиент А/Б, operator, смена статусов, выход). Работает с отдельной временной базой и сама придумает тестовый пароль.",
      "context": "Права доступа",
      "category": "tests",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "тесты",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "unittest",
      "cmd": "python -m unittest discover -s tests -v",
      "purpose": "Запустить имеющийся набор автотестов (на исходной версии ожидается 9 тестов и 3 неуспеха).",
      "context": "Проверка тестов",
      "category": "tests",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "тесты",
        "проверка"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "netlify-status",
      "cmd": "netlify status",
      "purpose": "Проверить состояние аккаунта и проекта Netlify.",
      "context": "Публикация",
      "category": "deploy",
      "module": "Модуль 2",
      "lesson": "KVb01. Лендинг услуги или проекта",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "netlify",
        "публикация"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "netlify-deploy",
      "cmd": "netlify deploy --prod --dir=dist",
      "purpose": "Опубликовать чистую папку dist по основному адресу уже привязанного проекта (и обновлять сайт так же).",
      "context": "Публикация и обновление сайта",
      "category": "deploy",
      "module": "Модуль 2",
      "lesson": "KVb01. Лендинг услуги или проекта",
      "shells": [
        "powershell",
        "cmd",
        "gitbash"
      ],
      "tags": [
        "netlify",
        "публикация"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "enable-wmp",
      "cmd": "Enable-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform",
      "purpose": "Включить компонент Windows Virtual Machine Platform — команда, которую предлагает установщик Docker.",
      "context": "Установка Docker",
      "category": "deploy",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "shells": [
        "powershell"
      ],
      "tags": [
        "docker",
        "windows"
      ],
      "warnings": [
        "В обычном PowerShell может выдать «Запрошенная операция требует повышения» — нужны права администратора; после изменения компонентов нужна перезагрузка."
      ],
      "placeholders": []
    },
    {
      "id": "docker-ps",
      "cmd": "docker compose ps",
      "purpose": "Проверить состояние сервисов: сервис portal должен быть запущен, при наличии health-check — статус healthy.",
      "context": "Проверка контейнера",
      "category": "deploy",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "docker"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "docker-logs",
      "cmd": "docker compose logs -f",
      "purpose": "Открыть журнал контейнеров при ошибке сборки или запуска.",
      "context": "Диагностика контейнера",
      "category": "deploy",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "docker"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "docker-stop",
      "cmd": "docker compose stop",
      "purpose": "Остановить учебный сервис.",
      "context": "Остановка контейнера",
      "category": "deploy",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "docker"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "docker-up",
      "cmd": "docker compose up -d --build",
      "purpose": "Пересобрать и снова поднять сервис из той же папки (локально и на сервере после git pull).",
      "context": "Пересборка контейнера",
      "category": "deploy",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "shells": [
        "powershell",
        "cmd"
      ],
      "tags": [
        "docker"
      ],
      "warnings": [],
      "placeholders": []
    },
    {
      "id": "setx-smtp-host",
      "cmd": "setx PORTAL_SMTP_HOST \"smtp.yandex.ru\"",
      "purpose": "Сохранить адрес SMTP-сервера в переменные окружения Windows.",
      "context": "Настройка почтовой отправки",
      "category": "smtp",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell"
      ],
      "tags": [
        "smtp",
        "переменные"
      ],
      "warnings": [
        "Выполняйте команды setx по одной; после них перезапустите сервер из нового окна PowerShell, иначе параметры не подхватятся."
      ],
      "placeholders": []
    },
    {
      "id": "setx-smtp-port",
      "cmd": "setx PORTAL_SMTP_PORT 465",
      "purpose": "Сохранить порт SMTP-сервера.",
      "context": "Настройка почтовой отправки",
      "category": "smtp",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell"
      ],
      "tags": [
        "smtp",
        "переменные"
      ],
      "warnings": [
        "Выполняйте команды setx по одной; после них перезапустите сервер из нового окна PowerShell."
      ],
      "placeholders": []
    },
    {
      "id": "setx-smtp-tls",
      "cmd": "setx PORTAL_SMTP_TLS \"ssl\"",
      "purpose": "Сохранить режим шифрования SMTP.",
      "context": "Настройка почтовой отправки",
      "category": "smtp",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell"
      ],
      "tags": [
        "smtp",
        "переменные"
      ],
      "warnings": [
        "Выполняйте команды setx по одной; после них перезапустите сервер из нового окна PowerShell."
      ],
      "placeholders": []
    },
    {
      "id": "setx-smtp-user",
      "cmd": "setx PORTAL_SMTP_USER \"<ПОЧТА_ПРОЕКТА>\"",
      "purpose": "Сохранить логин ящика проекта.",
      "context": "Настройка почтовой отправки",
      "category": "smtp",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell"
      ],
      "tags": [
        "smtp",
        "переменные"
      ],
      "warnings": [
        "Выполняйте команды setx по одной; после них перезапустите сервер из нового окна PowerShell."
      ],
      "placeholders": [
        "<ПОЧТА_ПРОЕКТА>"
      ]
    },
    {
      "id": "setx-smtp-from",
      "cmd": "setx PORTAL_SMTP_FROM \"<ПОЧТА_ПРОЕКТА>\"",
      "purpose": "Сохранить адрес отправителя.",
      "context": "Настройка почтовой отправки",
      "category": "smtp",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell"
      ],
      "tags": [
        "smtp",
        "переменные"
      ],
      "warnings": [
        "Выполняйте команды setx по одной; после них перезапустите сервер из нового окна PowerShell."
      ],
      "placeholders": [
        "<ПОЧТА_ПРОЕКТА>"
      ]
    },
    {
      "id": "setx-smtp-password",
      "cmd": "setx PORTAL_SMTP_PASSWORD \"<ПАРОЛЬ_ПРИЛОЖЕНИЯ>\"",
      "purpose": "Сохранить пароль приложения Яндекс Почты.",
      "context": "Настройка почтовой отправки",
      "category": "smtp",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "shells": [
        "powershell"
      ],
      "tags": [
        "smtp",
        "переменные"
      ],
      "warnings": [
        "Выполняйте команды setx по одной; после них перезапустите сервер из нового окна PowerShell."
      ],
      "placeholders": [
        "<ПАРОЛЬ_ПРИЛОЖЕНИЯ>"
      ]
    },
    {
      "id": "reload",
      "cmd": "/reload",
      "purpose": "Обновить текущую сессию ZCode после изменения настроек MCP. Вводится отдельным сообщением в поле чата.",
      "context": "ZCode, чат",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02–KVc03",
      "shells": [],
      "tags": [
        "чат",
        "zcode"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "agent-label",
      "cmd": "@agent:<имя>",
      "purpose": "Метка явного запуска роли в начале сообщения в Koda Desktop.",
      "context": "Koda Desktop, поле ввода",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc03. Команда агентов",
      "shells": [],
      "tags": [
        "чат",
        "роли"
      ],
      "warnings": [],
      "placeholders": [
        "<имя>"
      ],
      "notTerminal": true
    },
    {
      "id": "role-tools",
      "cmd": "tools: [Read]",
      "purpose": "Строка в файле роли ZCode, задающая роли доступ только к чтению файлов.",
      "context": "Файл роли (.zcode/agents/, ~/.zcode/agents/)",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc03. Команда агентов",
      "shells": [],
      "tags": [
        "роли",
        "конфиг"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "mcp-npx",
      "cmd": "npx",
      "purpose": "Значение поля «Команда» для локального MCP-сервера (stdio) в KodaCode; запускает пакеты из экосистемы Node.js.",
      "context": "KodaCode, «Настройки → MCP»",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02. MCP и работа с источниками",
      "shells": [],
      "tags": [
        "mcp",
        "настройки"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "mcp-args",
      "cmd": "-y chrome-devtools-mcp@latest",
      "purpose": "Значение поля «Аргументы»: указывает пакет и позволяет запустить его без дополнительного подтверждения от npx.",
      "context": "KodaCode, пример локального подключения Chrome DevTools MCP",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02. MCP и работа с источниками",
      "shells": [],
      "tags": [
        "mcp",
        "настройки"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "mcp-env",
      "cmd": "TOKEN=value",
      "purpose": "Подсказка формата переменных окружения «имя=значение» для поля «Переменные окружения».",
      "context": "KodaCode, настройки MCP",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02. MCP и работа с источниками",
      "shells": [],
      "tags": [
        "mcp",
        "настройки"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "mcp-disk-url",
      "cmd": "https://mcp.360.yandex.net/v1/disk/mcp",
      "purpose": "URL MCP-сервера Яндекс Диска в поле URL (подключение yandex-disk-lesson).",
      "context": "ZCode, настройки MCP",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02. MCP и работа с источниками",
      "shells": [],
      "tags": [
        "mcp",
        "яндекс"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "mcp-calendar-url",
      "cmd": "https://mcp.360.yandex.net/v1/calendar/mcp",
      "purpose": "Адрес MCP-сервера Яндекс Календаря в поле «Сайт» (подключение yandex-calendar-lesson).",
      "context": "KodaCode, настройки MCP",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02. MCP и работа с источниками",
      "shells": [],
      "tags": [
        "mcp",
        "яндекс"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "mcp-auth-header",
      "cmd": "Authorization: OAuth <ТОКЕН>",
      "purpose": "Строка для поля «Заголовки» в KodaCode: имя заголовка и значение на одной строке, между OAuth и токеном пробел.",
      "context": "KodaCode, MCP Календаря",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02. MCP и работа с источниками",
      "shells": [],
      "tags": [
        "mcp",
        "настройки"
      ],
      "warnings": [],
      "placeholders": [
        "<ТОКЕН>"
      ],
      "notTerminal": true
    },
    {
      "id": "mcp-auth-json",
      "cmd": "{\"Authorization\": \"OAuth <ТОКЕН>\"}",
      "purpose": "JSON-формат поля «Заголовки» в ZCode.",
      "context": "ZCode, MCP Диска",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02. MCP и работа с источниками",
      "shells": [],
      "tags": [
        "mcp",
        "настройки"
      ],
      "warnings": [],
      "placeholders": [
        "<ТОКЕН>"
      ],
      "notTerminal": true
    },
    {
      "id": "chat-skill-use",
      "cmd": "Используй weekly-review.",
      "purpose": "Вызвать навык по имени в новом чате, если в интерфейсе нет списка выбора навыков.",
      "context": "ZCode / KodaCode, новый чат проекта",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc01. Собственные Skills",
      "shells": [],
      "tags": [
        "чат",
        "навыки"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "chat-skill-find",
      "cmd": "Найди навык, который делает отчёт.",
      "purpose": "Попросить агента найти навык по описанию, если имя забылось.",
      "context": "ZCode / KodaCode",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc01. Собственные Skills",
      "shells": [],
      "tags": [
        "чат",
        "навыки"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "chat-skill-run",
      "cmd": "Собери новый обзор",
      "purpose": "Короткая фраза после выбора плашки weekly-review: запускает навык на новых заметках.",
      "context": "ZCode, новый чат",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc01. Собственные Skills",
      "shells": [],
      "tags": [
        "чат",
        "навыки"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "chat-skill-chain",
      "cmd": "Последовательно используй rental-intake, rental-quote-draft, rental-quote-check",
      "purpose": "Запустить три навыка по очереди с ожиданием подтверждения между шагами.",
      "context": "KodaCode, цепочка навыков",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc01. Собственные Skills",
      "shells": [],
      "tags": [
        "чат",
        "навыки"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "chat-readonly",
      "cmd": "пока только прочитай",
      "purpose": "Задать агенту режим только чтения без изменений.",
      "context": "ZCode / KodaCode, чат",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc02. MCP и работа с источниками",
      "shells": [],
      "tags": [
        "чат",
        "ограничения"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "chat-continue",
      "cmd": "продолжай",
      "purpose": "Короткое сообщение, чтобы продолжить начатую задачу после остановки координатора.",
      "context": "ZCode, чат",
      "category": "chat",
      "module": "Модуль 3",
      "lesson": "KVc03. Команда агентов",
      "shells": [],
      "tags": [
        "чат"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "chat-port-busy",
      "cmd": "порт занят открой другой",
      "purpose": "Попросить агента открыть предпросмотр на другом свободном порту, если порт занят другим проектом.",
      "context": "ZCode / KodaCode, предпросмотр локального сервера",
      "category": "chat",
      "module": "Модуль 2",
      "lesson": "KVb03. Интерактив и логика",
      "shells": [],
      "tags": [
        "чат",
        "сервер"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    },
    {
      "id": "chat-server-request",
      "cmd": "Запусти локальный сервер из папки текущего проекта и дай мне адрес, по которому я смогу открыть страницу в браузере.",
      "purpose": "Запрос агенту в чат: запустить сервер и сообщить адрес.",
      "context": "Локальный запуск через агента",
      "category": "chat",
      "module": "Модуль 2",
      "lesson": "KVb01. Лендинг услуги или проекта",
      "shells": [],
      "tags": [
        "чат",
        "сервер"
      ],
      "warnings": [],
      "placeholders": [],
      "notTerminal": true
    }
  ],
  "recipes": [
    {
      "id": "recipe-git-first",
      "title": "Первый коммит и отправка на GitHub",
      "purpose": "Создать локальный репозиторий, зафиксировать первый снимок и выложить его на GitHub.",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "warnings": [
        "Вместо <ЛОГИН>/<РЕПОЗИТОРИЙ> подставьте свою ссылку из GitHub (кнопка Code → HTTPS).",
        "На уроке KVd03 публиковать проект и делать git push не нужно."
      ],
      "steps": [
        {
          "cmd": "git init",
          "note": "Создать локальный репозиторий в текущей папке."
        },
        {
          "cmd": "git add .",
          "note": "Подготовить все файлы к коммиту."
        },
        {
          "cmd": "git commit -m \"first commit\"",
          "note": "Зафиксировать первый снимок."
        },
        {
          "cmd": "git branch -M main",
          "note": "Переименовать ветку в main."
        },
        {
          "cmd": "git remote add origin https://github.com/<ЛОГИН>/<РЕПОЗИТОРИЙ>.git",
          "note": "Привязать удалённый репозиторий."
        },
        {
          "cmd": "git push -u origin main",
          "note": "Отправить коммиты на GitHub и связать ветку."
        }
      ]
    },
    {
      "id": "recipe-git-setup",
      "title": "Первичная настройка Git",
      "purpose": "Один раз задать имя и почту, чтобы Git подписывал коммиты.",
      "module": "Модуль 1",
      "lesson": "KV1. Бонус. Git и GitHub",
      "warnings": [],
      "steps": [
        {
          "cmd": "git config --global user.name \"<НИКНЕЙМ>\"",
          "note": "Имя автора коммитов."
        },
        {
          "cmd": "git config --global user.email \"<EMAIL>\"",
          "note": "Почта автора коммитов."
        },
        {
          "cmd": "git config --global --list",
          "note": "Проверить, что настройки сохранились."
        }
      ]
    },
    {
      "id": "recipe-preview",
      "title": "Локальный предпросмотр страницы",
      "purpose": "Открыть HTML-страницу как сайт на локальном сервере и посмотреть её в браузере.",
      "module": "Модуль 2",
      "lesson": "KVb01. Лендинг услуги или проекта",
      "warnings": [
        "Если порт 8000 занят — замените число на 8001 и в команде, и в адресе.",
        "Остановка сервера — Ctrl + C."
      ],
      "steps": [
        {
          "cmd": "Set-Location -LiteralPath '<ПУТЬ_К_ПАПКЕ_ПРОЕКТА>'",
          "note": "Перейти в папку с index.html."
        },
        {
          "cmd": "py -3.14 -m http.server 8000 --bind 127.0.0.1",
          "note": "Запустить локальный сервер."
        },
        {
          "cmd": "http://127.0.0.1:8000",
          "note": "Открыть адрес в браузере (это не команда терминала)."
        }
      ]
    },
    {
      "id": "recipe-portal",
      "title": "Запуск портала «Контур»",
      "purpose": "Поднять сервер клиентского портала и задать учебный пароль.",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "warnings": [
        "Нужен Python 3.10+.",
        "При первом запуске сервер просит задать учебный пароль от 10 символов дважды.",
        "Если порт 8775 занят — используйте python server.py --port 8776 и в адресах замените 8775 на 8776."
      ],
      "steps": [
        {
          "cmd": "Set-Location -LiteralPath '<ПУТЬ_К_ПАПКЕ>/start'",
          "note": "Перейти в папку start проекта."
        },
        {
          "cmd": "python server.py",
          "note": "Запустить сервер (адрес http://127.0.0.1:8775/)."
        },
        {
          "cmd": "Ctrl + C",
          "note": "Остановить сервер (клавиши, не команда)."
        }
      ]
    },
    {
      "id": "recipe-smtp",
      "title": "Настройка почтовой отправки (SMTP)",
      "purpose": "Сохранить параметры Яндекс Почты в переменные окружения Windows.",
      "module": "Модуль 4",
      "lesson": "KVd02. Клиентский портал",
      "warnings": [
        "Выполняйте команды по одной.",
        "После setx перезапустите сервер из нового окна PowerShell, иначе параметры не подхватятся."
      ],
      "steps": [
        {
          "cmd": "setx PORTAL_SMTP_HOST \"smtp.yandex.ru\"",
          "note": "Адрес SMTP-сервера."
        },
        {
          "cmd": "setx PORTAL_SMTP_PORT 465",
          "note": "Порт SMTP."
        },
        {
          "cmd": "setx PORTAL_SMTP_TLS \"ssl\"",
          "note": "Режим шифрования."
        },
        {
          "cmd": "setx PORTAL_SMTP_USER \"<ПОЧТА_ПРОЕКТА>\"",
          "note": "Логин ящика проекта."
        },
        {
          "cmd": "setx PORTAL_SMTP_FROM \"<ПОЧТА_ПРОЕКТА>\"",
          "note": "Адрес отправителя."
        },
        {
          "cmd": "setx PORTAL_SMTP_PASSWORD \"<ПАРОЛЬ_ПРИЛОЖЕНИЯ>\"",
          "note": "Пароль приложения Яндекс Почты."
        }
      ]
    },
    {
      "id": "recipe-release",
      "title": "Стартовая версия и проверка перед релизом",
      "purpose": "Зафиксировать исходную версию учебного проекта, прогнать тесты и отметить метками.",
      "module": "Модуль 4",
      "lesson": "KVd03. Подготовка к релизу",
      "warnings": [
        "Коммитите только исходники: без runtime, reports, .env, копий и кэша.",
        "git push на этом уроке не делать."
      ],
      "steps": [
        {
          "cmd": "python --version",
          "note": "Проверить наличие Python."
        },
        {
          "cmd": "git init -b main",
          "note": "Создать отдельный репозиторий с веткой main."
        },
        {
          "cmd": "git add app.py logic.py web tests README.txt REQUIREMENTS.txt AGENTS.md .gitignore .env.example",
          "note": "Подготовить исходники к коммиту."
        },
        {
          "cmd": "git diff --cached --name-only",
          "note": "Проверить состав индекса."
        },
        {
          "cmd": "git commit -m \"Save training start\"",
          "note": "Зафиксировать стартовую версию."
        },
        {
          "cmd": "git tag v0-start",
          "note": "Поставить метку исходной версии."
        },
        {
          "cmd": "python -m unittest discover -s tests -v",
          "note": "Прогнать автотесты (ожидается 9 тестов и 3 неуспеха)."
        },
        {
          "cmd": "git tag v1-ready",
          "note": "Пометить проверенную готовую версию."
        }
      ]
    },
    {
      "id": "recipe-docker",
      "title": "Docker: запуск и пересборка сервиса",
      "purpose": "Проверить Docker, поднять сервис и Diagnose ошибки через журнал.",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "warnings": [],
      "steps": [
        {
          "cmd": "docker --version",
          "note": "Проверить установку Docker Desktop."
        },
        {
          "cmd": "docker compose up -d --build",
          "note": "Собрать и поднять сервис."
        },
        {
          "cmd": "docker compose ps",
          "note": "Проверить состояние (portal — running/healthy)."
        },
        {
          "cmd": "docker compose logs -f",
          "note": "Журнал при ошибке сборки или запуска."
        },
        {
          "cmd": "docker compose stop",
          "note": "Остановить сервис."
        }
      ]
    },
    {
      "id": "recipe-vps",
      "title": "Обновление проекта на сервере",
      "purpose": "Забрать изменения из GitHub и пересобрать проект на VPS.",
      "module": "Модуль 4",
      "lesson": "KVd04. Публикация и передача проекта",
      "warnings": [],
      "steps": [
        {
          "cmd": "git pull",
          "note": "Забрать изменения из GitHub в папку развёрнутого проекта."
        },
        {
          "cmd": "docker compose up -d --build",
          "note": "Пересобрать и поднять сервис."
        }
      ]
    }
  ]
};
