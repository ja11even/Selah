import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    overflow-x:hidden;
}

html, body{
background-color: #e1f4cb;
    min-height: 100%;
}

body{
   line-height: 1.5;
   font-family: 'MyFont';
}

html{
    scrollbar-width: none;
    -ms-overflow-style: none;
}

body::-webkit-scrollbar{
    display: none;
}

.ReactModal__Overlay{
    background-color: rgba(0,0,0,0.7) !important;
    position: fixed;
    inset: 0;
    z-index: 999;
    display: flex;
    justify-content: center;
    padding-top: 70px;
    align-items: center;
}

.ReactModal__Content{
cursor:default;
    position: static !important;
    inset: auto !important;
    padding: 0 !important;
    border: none;
    background: none;
    max-width: 100%;
    width:90%;
}

`;
