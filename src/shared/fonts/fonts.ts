// Next.js `next/font/local` is not available in a plain React build.
// Экспортируем shim, который предоставляет поле `variable` —
// строку-класс для добавления на body. Подключение файлов шрифтов
// реализовано через CSS (@font-face) в `src/styles/global.scss`.
export const gilroyFont = {
  variable: "gilroy-font",
};
