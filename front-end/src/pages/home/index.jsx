import * as styled from "./style";
import { GlobalStyle } from "../../../public/styles/globalStyle.js";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    fetch("https://uphere.onrender.com/me", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Token inválido ou expirado.");
        }

        return res.json();
      })
      .then((userData) => {
        setUser(userData);
      })
      .catch((err) => {
        console.error("Erro ao validar token:", err);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate]);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const res = await fetch("https://uphere.onrender.com/files", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
      });
      
      const data = await res.json();
      setFiles(data);
    } catch (error) {
      console.log("Ocorreu um erro:", error);
    }
  }
  
  if (!user) return null;

  const submitFiles = async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch('https://uphere.onrender.com/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: formData
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.msg);
        fetchFiles();
      } else {
        alert(`Ocorreu um erro: ${data.error}`);
      }
    } catch (error) {
      console.error("Ocorreu um erro:", error);
      alert("Não foi possível enviar os arquivos. Tente novamente");
    }
  }
  
  const deleteFile = async (id) => {
    const confirmDelete = window.confirm(
      "Você tem certeza que deseja excluir esse arquivo? Essa ação é permanente.",
    );
    if (!confirmDelete) return;
    
    const res = await fetch(`https://uphere.onrender.com/delete-file/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
    }).then((res) => res.json()).then((data) => {
      alert(data.message);
      fetchFiles();
    });
  }

  const logout = () => {
    const confirmLogout = window.confirm("Tem certeza que deseja sair da sua conta?");

    if (!confirmLogout) return;
    
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  const deleteAcc = () => {
    const confirmDelete = window.confirm(
      "Você tem certeza que deseja excluir sua conta? Essa ação apagará todos os seus arquivos atuais permanentemente.",
    );
    if (!confirmDelete) return;

    fetch(`https://uphere.onrender.com/delete-account`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        alert(data.message);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/register");
      })
      .catch((error) => {
        console.error("Erro ao excluir a conta:", error);
      });
  }

  const goToGithub = () => {
    window.open("https://github.com/developerferreira", "_blank");
  }

  const getFileImg = (file) => {
    const pathName = new URL(file.url).pathname;
    const fileFormats = ["jpg", "png", "webp", "svg", "pdf", "gif", "psd", "raw", "tiff", "bmp"];
    const isImg = fileFormats.some(ext => pathName.endsWith(`.${ext}`));

    return isImg ? file.url : `https://icons.veryicon.com/png/o/file-type/system-icon/unknown-file-types.png`;

    // https://cdn-icons-png.flaticon.com/512/9166/9166568.png
    // https://cdn-icons-png.flaticon.com/512/8532/8532832.png
  }

  const openFile = (file) => {
    window.open(file.url, "_blank");
  }

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css"></link>
      <GlobalStyle />

      <styled.Header>
        <styled.Title>
          Olá <styled.TxtDestaque>{user.displayName}</styled.TxtDestaque>! Boas vindas ao Uphere 😉.
        </styled.Title>

        <styled.DivCenter>
          <styled.logoutBtn onClick={logout} title="Sair da conta"><styled.Icon className="bi bi-box-arrow-left"></styled.Icon></styled.logoutBtn>
          <styled.deleteBtn onClick={deleteAcc} title="Excluir conta"><styled.Icon className="bi bi-trash3"></styled.Icon></styled.deleteBtn>
        </styled.DivCenter>
      </styled.Header>

      <styled.Container>
        <styled.Title>Escolha um arquivo para fazer upload</styled.Title>

        <form onSubmit={submitFiles} encType="multipart/form-data">
          <styled.FileInput type="file" name="files" id="files" multiple />
          <styled.SubmitBtn type="submit" value="Enviar" />
        </form>
      </styled.Container>

      <styled.FilesContainer>
        {files.map(file => (
          <styled.FileWrapper key={file.id}>
            <styled.DeleteIcon className="bi bi-trash3" onClick={() => deleteFile(file.id)}></styled.DeleteIcon>

            <styled.File src={getFileImg(file)} width={200}onClick={() => openFile(file)}/>
          </styled.FileWrapper>
        ))}
      </styled.FilesContainer>

      <styled.Footer>
        <styled.GithubIcon className="bi bi-github" onClick={goToGithub}></styled.GithubIcon>
        <styled.FooterTxt onClick={goToGithub}>Cauã Ferreira</styled.FooterTxt>
      </styled.Footer>
    </>
  );
}

export default Home;
