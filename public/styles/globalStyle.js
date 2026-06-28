import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html, body, #root {
        min-height: 100%;
        background: linear-gradient(to right, #1F242D, #13161C);
    }

    body {
        font-family: 'Poppins', sans-serif;
    }

    li {
        list-style: none;
    }
    input {
        width: 300px;
        padding: 10px;
        border: 2px solid #2A303A;
        border-radius: 4px;
        background-color: #2A2F37;
        color: white;

        &::placeholder {
            color: #f5f5f568;
            font-family: 'Poppins', sans-serif;
        }
        &:focus {
            border-color: #4A4F59;
            outline: none;
        }
    }

    input, button {
        margin-top: 5px;
        margin-bottom: 15px;
        font-size: 16px;
        font-family: Arial, sans-serif;
    }

    @media (max-width: 700px) {
        input {
            width: fit-content;
        }
    }
`;