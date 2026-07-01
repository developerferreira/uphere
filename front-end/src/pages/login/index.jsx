import * as styled from "./style"
import { GlobalStyle } from "../../../public/styles/globalStyle.js"
import { useRef } from "react"
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const emailRef = useRef();
  const passwordRef = useRef();

  async function onLoginButtonClick() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRef.current.value || !passwordRef.current.value) {
      alert("Por favor, preencha todos os campos.")
      return false
    } else if (!emailRegex.test(emailRef.current.value)) {
      alert("Por favor, insira um email válido.")
      return false
    }
    
    const userData = {
      email: emailRef.current.value,
      password: passwordRef.current.value
    };

    try {
      const res = await fetch('https://uphere.onrender.com/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      navigate('/home');
    } catch (err) {
      alert("Erro ao fazer login. Por favor, tente novamente mais tarde.");
      console.error('Erro ao fazer login:', err);
    }
  }

  return (
    <>
      <link rel="icon" href="../../public/favicon.png" type="image/png" />
      <GlobalStyle />
      <styled.HeaderContainer>
        <styled.HeaderDiv>
          <styled.Title>UserAuth</styled.Title>
          {/* <ul>
                <li><LinkElement href="#">Sobre</LinkElement></li>
              </ul> */}
        </styled.HeaderDiv>
      </styled.HeaderContainer>

      <styled.LoginContainer>
        <styled.Title>Fazer login</styled.Title>

        <input ref={emailRef} type="email" placeholder="Digite seu email" />
        <input ref={passwordRef} type="password" placeholder="Digite sua senha" />

        <styled.StyledLink to="/register">
          <styled.LinkElement>Não possui uma conta? <styled.TxtDestaque>Cadastre-se</styled.TxtDestaque></styled.LinkElement>
        </styled.StyledLink>

        <hr />

        <button id="login__button" onClick={onLoginButtonClick}>Entrar</button>
      </styled.LoginContainer>
    </>
  )
}

export default Login