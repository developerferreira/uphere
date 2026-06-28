import styled from "styled-components";
import { Link } from "react-router-dom";

export const HeaderContainer = styled.div`
    /* display: flex;
    flex-direction: column; */
    padding: 10px;
    padding-bottom: 15px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
`;

export const HeaderDiv = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: left;
`;

export const Title = styled.h1`
    text-align: center;
    font-family: 'Poppins', sans-serif;
    margin: 5px;
    color: #F5F5F5;
    /* background-color: red; */
`;

export const PColor = styled.p`
    font-family: Arial, sans-serif;
    margin: 5px;
    color: white;
`;

export const StyledLink = styled(Link)`
    text-decoration: none;
`;

export const LinkElement = styled.a`
    text-decoration: none;
    color: #F5F5F5;
    font-size: 18px;
    font-family: 'Poppins', sans-serif;
    font-weight: bolder;

    &:hover {
        text-decoration: underline;
    }
`;

export const RegisterContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 3px solid #2A303A;
    width: 350px;
    margin: 80px auto;
    padding: 20px;

    ${Title} {
        margin-top: 20px;
        margin-bottom: 20px;
    }
    ${PColor} {
        margin-top: 0;
    }
    ${LinkElement} {
        text-decoration: none;
        color: #F5F5F5;
        font-size: 15px;
        font-weight: bold;
        font-family: 'Poppins', sans-serif;
        margin-top: 10px;
        margin-bottom: 15px;
        /* box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25); */
    }
    ${'hr'} {
        width: 100%;
        border: 1px solid #2A303A;
        margin-bottom: 15px;
    }
    ${'button'} {
        width: 250px;
        padding: 10px;
        border: none;
        background-color: #3BA6FF;
        color: #1F242D;
        font-weight: bold;
        font-family: 'Poppins', sans-serif;
        border-radius: 4px;
        transition: 0.2s;

        &:hover {
            cursor: pointer;
            background-color: #3195e6;
        }

        &:active {
            background-color: #2a74b3;
        }
    }

    @media (max-width: 700px) {
        ${'input'} {
            width: 100%;
        }
    }
`;

export const TxtDestaque = styled.span`
    color: #3BA6FF;
    font-weight: bold;
    text-decoration: underline;
`;