import styled from "styled-components";

export const Header = styled.header`
  padding: 20px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const DivCenter = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Title = styled.h1`
  font-size: 24px;
  color: white;
`;

export const TxtDestaque = styled.span`
  font-weight: bold;
  color: #3BA6FF;
`;

export const Icon = styled.i `
  font-size: 1.4rem;
  font-weight: bolder;
`;

export const logoutBtn = styled.button`
  font-size: 16px;
  background-color: transparent;
  border-color: white;
  border-radius: 6px;
  padding: 10px 15px;
  margin-right: 10px;
  color: white;
  cursor: pointer;
  transition: 0.4s ease-in-out;

  &:hover {
    background-color: #FF3B3B;
    border-color: #FF3B3B;
  }

  &:active {
    background-color: #FF1E1E;
    border-color: #FF1E1E;
  }
`;

export const deleteBtn = styled.button`
  font-size: 16px;
  background-color: transparent;
  border-radius: 6px;
  border-color: white;
  padding: 10px 15px;
  color: white;
  cursor: pointer;
  transition: 0.4s ease-in-out;

  &:hover {
    background-color: black;
    border-color: transparent;
  }

  &:active {
    background-color: #333;
    border-color: transparent;
  }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  gap: 100px;
  margin: auto;
  width: 600px;
  height: 300px;
  padding: 20px;
  border: 3px solid white;
  border-radius: 6px;
  box-shadow: 5px 5px #0000005b;
`;

export const FileInput = styled.input`
  display: inline-block;
  padding: 12px 20px;
  background: transparent;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.4s ease-in-out;

  &:hover {
    background: #3BA6FF;
    border-color: transparent;
  }

  &:active {
    background-color: #2879ba;
  }
`;

export const SubmitBtn = styled.input`
  border-radius: 6px;
  cursor: pointer;
  transition: 0.4s ease-in-out;

  &:hover {
    background-color: #3BA6FF;
    border-color: #3BA6FF;
  }

  &:active {
    background-color: #2879ba;
  }
`;

export const FilesContainer = styled.div`
  border: 3px solid white;
  border-radius: 6px;
  padding: 20px;
  margin: 20px 20px;
  display: flex;
  gap: 10px;
  box-shadow: 5px 5px #0000005b;
`;

export const FileWrapper = styled.div`
  position: relative;
  width: 200px;
  cursor: pointer;

  &:hover img {
    opacity: 0.5;
  }

  &:hover i {
    opacity: 1;
  }
`;

export const File = styled.img`
  max-height: 112px;
  cursor: zoom-in;
  transition: 0.2s ease-in-out;

  &:hover {
    opacity: 0.5;
  }
`;

export const DeleteIcon = styled.i`
  cursor: pointer;
  position: absolute;
  top: 10px;
  right: 10px;
  color: white;
  font-size: 20px;
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
  z-index: 1;
`;

export const Footer = styled.footer`
  display: flex;
  flex-direction: row;
  gap: 10px;
  font-size: 1.5rem;
  padding: 20px;
`;

export const FooterTxt = styled.p`
  font-weight: bolder;
  color: #008cff;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const GithubIcon = styled.i`
  color: white;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }
`;