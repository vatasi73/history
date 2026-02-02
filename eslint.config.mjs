import js from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import prettier from "eslint-plugin-prettier";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default [
  // Игнорируем директории, которые не имеют смысла для линтинга
  // dist/         — результат сборки (генерируемый код)
  // node_modules/ — сторонние зависимости
  {
    ignores: ["dist/**", "node_modules/**", "webpack.config.js"],
  },
  // Базовые рекомендованные правила ESLint для JavaScript
  // Ловят реальные ошибки:
  // - использование несуществующих переменных
  // - unreachable code
  // - ошибки условий и typeof
  // - забытые return
  js.configs.recommended,
  // Рекомендованные правила для TypeScript (Flat Config)
  // Добавляют понимание типов и TS-синтаксиса:
  // - защита от некорректного использования типов
  // - поиск типовых TS-ошибок
  // - базовые best practices
  //
  // НЕ strict-режим, а безопасный минимум
  ...tseslint.configs.recommended,
  eslintConfigPrettier,
  // React + Hooks + Prettier
  // Применяется ТОЛЬКО к TypeScript файлам с JSX (.ts / .tsx)

  {
    files: ["**/*.ts", "**/*.tsx"],
    // Подключаем плагины
    plugins: {
      // Понимание JSX, компонентов и пропсов
      react,
      // Контроль правильного использования React Hooks
      // (useEffect, useMemo, useCallback и т.д.)
      "react-hooks": reactHooks,
      // Запускает Prettier как ESLint-правило
      // Форматирование становится частью lint-проверки
      prettier,
    },
    // Настройки для eslint-plugin-react
    // Автоматически определяет версию React из node_modules
    settings: {
      react: {
        version: "detect",
      },
    },
    // Локальные правила для React / TypeScript
    rules: {
      // React 17+ не требует импорта React для JSX
      // Выключаем устаревшее правило
      "react/react-in-jsx-scope": "off",
      // Предупреждает о неиспользуемых переменных, аргументах и импортах
      // Используем warn, чтобы не блокировать разработку
      "@typescript-eslint/no-unused-vars": "warn",
      // Проверяет соответствие кода правилам Prettier
      // Все проблемы форматирования отображаются как warning
      "prettier/prettier": "warn",
    },
  },
];
