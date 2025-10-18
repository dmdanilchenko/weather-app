import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Poppins', sans-serif;
    background: linear-gradient(135deg, #e0f2fe, #f0f9ff);
    color: #1e3a8a;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }
`;
