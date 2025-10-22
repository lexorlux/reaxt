import logo from './logo.svg';
import { useState } from "react";
import axios from "axios";
import './App.css';

function App() {

  const [Email, setEmail] = useState("");
  const [Senha, setSenha] = useState("");

  function handleEmail(e) {
    setEmail(e.target.value);
    console.log(e.target.value);
  }

  function handleSenha(e) {
    setSenha(e.target.value);
    console.log(e.target.value);
  }

  function Logar(e) {
    e.preventDefault();
    axios.post("http://172.30.1.111:5000/login", { email: Email, senha: Senha })
      .then((resposta) => {
        if (resposta.status === 200) {
          console.log("Login realizado com sucesso")
          window.alert("Login realizado com sucesso")
          window.localStorage.setIten("token", resposta.data.token);
        } 
      }).catch((erro) => {
        console.log(erro);
      })
  }

  return (
    <div className="App">
      <form onSubmit={(e) => Logar(e)}>
        <input type="email" placeholder="email" value={Email} onChange={(e) => handleEmail(e)}></input>
        <input type="password" placeholder="senha" value={Senha} onChange={(e) => handleSenha(e)}></input>
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default App;
