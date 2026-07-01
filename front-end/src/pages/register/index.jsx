import * as styled from "./style"
import { GlobalStyle } from "../../../public/styles/globalStyle"
import { useRef } from "react"
import { Link, useNavigate } from "react-router-dom"; 

function Register() {
  const navigate = useNavigate();
  const usernameRef = useRef();
  const displayNameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  async function onRegisterButtonClick() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; // Mínimo 8 caracteres, pelo menos uma letra e um número

    if (!usernameRef.current.value || !emailRef.current.value || !passwordRef.current.value) {
      alert("Por favor, preencha todos os campos.")
      return false
    } else if (!emailRegex.test(emailRef.current.value)) {
      alert("Por favor, insira um email válido.")
      return false
    } else if (!passwordRegex.test(passwordRef.current.value)) {
      alert("A senha deve ter no mínimo 8 caracteres, incluindo pelo menos uma letra e um número.")
      return false
    }

    const userData = {
      username: usernameRef.current.value,
      displayName: displayNameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value
    };

    const res = await fetch('https://uphere.onrender.com/registrar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });

    const data = await res.json();

    if (res.ok) {
      alert(data.message);
      navigate('/login');
    } else {
      alert(data.message);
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
                <li><Link href="#">Sobre</Link></li>
              </ul> */}
        </styled.HeaderDiv>
      </styled.HeaderContainer>

      <styled.RegisterContainer>
        <styled.Title>Criar conta</styled.Title>

        <input ref={usernameRef} type="text" placeholder="Digite seu nome de usuário" title="Esse nome será usado para identificar sua conta. Ele é único." />
        <input ref={displayNameRef} type="text" placeholder="Digite seu nome de exibição" />
        <input ref={emailRef} type="email" placeholder="Digite seu email" />
        <input ref={passwordRef} type="password" placeholder="Digite sua senha" />

        <styled.StyledLink to={"/login"}>
          <styled.LinkElement>Já possui uma conta? <styled.TxtDestaque>Faça login</styled.TxtDestaque></styled.LinkElement>
        </styled.StyledLink>
        <hr />

        <button id="register__button" onClick={onRegisterButtonClick}>Cadastrar</button>
      </styled.RegisterContainer>
    </>
  )
}

export default Register