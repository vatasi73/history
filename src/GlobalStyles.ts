import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=PT+Sans&display=swap');

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    height: 100%;
    font-family: ${({ theme }) => theme.typography.fontFamily.PTSans}, sans-serif;
    background-color: rgba(244, 245, 249, 1);
    color: ${({ theme }) => theme.colors.BlackBlue};
    line-height: 1.5;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.typography.fontFamily.Bebas}, sans-serif;
    font-weight: normal;
  }

  ul, ol {
    list-style: none;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  img, picture, video, canvas, svg {
    display: block;
    max-width: 100%;
  }

  button, input, select, textarea {
    font: inherit;
    background: none;
    border: none;
    outline: none;
  }

  /* Переменные для Slider (совместимость с проектом slider) */
  :root {
    --color-surface: #fff;
    --color-border: #e5e7eb;
    --color-accent: rgba(66, 86, 122, 1);
    --color-text: rgba(66, 86, 122, 1);
    --color-text-muted: #6b7280;
    --space-sm: 0.5rem;
  }
`;
