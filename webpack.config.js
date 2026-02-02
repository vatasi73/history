const path = require("path");
// Node.js модуль для работы с путями (нужно для корректного пути к dist)

const HtmlWebpackPlugin = require("html-webpack-plugin");
// Плагин для генерации HTML и автоматического подключения bundle.js

module.exports = {
  mode: "development",
  devtool: "eval-cheap-module-source-map",
  // Режим сборки и source maps для отладки в dev

  entry: "./src/index.tsx",
  // Точка входа приложения
  // Отсюда Webpack начинает строить граф зависимостей

  output: {
    path: path.resolve(__dirname, "dist"),
    // Абсолютный путь к папке со скомпилированным приложением

    filename: "bundle.js",
    // Имя итогового JS-файла сборки

    clean: true,
    // Очищает папку dist перед каждой новой сборкой
  },

  resolve: {
    extensions: [".ts", ".tsx", ".js"],
    // Позволяет импортировать файлы без указания расширений
    // import App from "./App" вместо "./App.tsx"
  },

  devServer: {
    port: 3000,
    // Порт, на котором запускается dev-сервер

    open: true,
    // Автоматически открывает браузер при старте сервера

    hot: true,
    // Hot Module Replacement — обновление модулей без перезагрузки страницы
  },

  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        // Применяет правило ко всем .ts и .tsx файлам

        use: "ts-loader",
        // ts-loader компилирует TypeScript в JavaScript
        // использует настройки из tsconfig.json

        exclude: /node_modules/,
        // Исключаем node_modules из обработки (ускоряет сборку)
      },

      {
        test: /\.css$/,
        // Применяется ко всем CSS файлам

        use: ["style-loader", "css-loader"],
        // css-loader — позволяет импортировать CSS в JS
        // style-loader — вставляет CSS в <style> внутри HTML
        // Нужно, например, для стилей Swiper
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      // Шаблон HTML-файла
      // Webpack автоматически вставит <script src="bundle.js">
    }),
  ],
};
