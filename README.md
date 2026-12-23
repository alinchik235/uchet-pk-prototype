# В финальном задании курса на основе ранее спроектированного интерфейса (Задание 11), UML-диаграмм (Задания 12, 13) и технического задания (Задание 14) реализуется работающий прототип программного продукта «УчетПК» с использованием возможностей искусственного интеллекта, а именно web-версии qwen-coder (https://coder.qwen.ai/).

## О проекте

«УчетПК» — десктопное приложение для системного администратора вуза. На текущем этапе создана минимальная основа приложения: стартовая страница с названием проекта, безопасная конфигурация Electron и настроенная сборка под Windows.

## Стек

- **Electron** — оболочка десктопного приложения;
- **React** — пользовательский интерфейс;
- **TypeScript** — язык разработки;
- **Vite** — сборка frontend;
- **electron-builder** — сборка Windows-приложения (`.exe`);
- **localStorage** — локальное хранение данных (доступ через `src/utils/storage.ts`).

## Структура проекта

```text
.
├─ electron/
│  ├─ main.ts                           # основной процесс Electron
│  └─ preload.ts                        # безопасный preload-мост
├─ src/
│  ├─ components/                       # переиспользуемые React-компоненты
│  │  └─ AppHeader.tsx
│  ├─ pages/                            # страницы приложения
│  │  └─ HomePage.tsx
│  ├─ types/                            # типы данных
│  │  ├─ index.ts
│  │  └─ global.d.ts
│  ├─ utils/                            # вспомогательная логика
│  │  └─ storage.ts
│  ├─ App.tsx
│  ├─ main.tsx
│  ├─ index.css
│  └─ vite-env.d.ts
├─ index.html
├─ electron-builder.yml                 # конфигурация сборки .exe
├─ vite.config.mts
├─ tsconfig.json
├─ tsconfig.electron.json
└─ package.json
```

## Команды

| Команда | Назначение |
|---|---|
| `npm install` | Установить зависимости |
| `npm run dev` | Запустить приложение в режиме разработки (Vite + Electron) |
| `npm run build` | Проверить типы и собрать React-интерфейс и код Electron |
| `npm run build:renderer` | Собрать только React-интерфейс в `dist/` |
| `npm run build:electron` | Скомпилировать код Electron в `dist-electron/` |
| `npm run build:dir` | Собрать распакованное приложение в `release/win-unpacked/` |
| `npm run build:exe` | Собрать установщик Windows `release/UchetPK-Setup-<версия>.exe` |
| `npm run typecheck` | Проверить типы TypeScript |

## Сборка Windows-приложения

Сборка выполняется на Windows командой `npm run build:exe`. Готовый установщик появляется в каталоге `release/`.

## Безопасность Electron

- `contextIsolation: true`;
- `nodeIntegration: false`;
- `sandbox: true`;
- взаимодействие renderer с Electron — только через `preload.ts` (`window.electronAPI`);
- внешние ссылки открываются в системном браузере.
