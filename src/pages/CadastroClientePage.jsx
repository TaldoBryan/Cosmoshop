import { useState } from "react";
import api from "../services/api";
import "../styles/CadastroCliente.css";

export default function CadastroCliente() {
  const [formulario, setFormulario] = useState({
    nome: "",
    cpf: "",
    email: "",
    telefone: "",
    nascimento: "",
    senha: "",
    confirmarSenha: "",
    cep: "",
    rua: "",
    numero: "",
    bairro: "",
    cidade: "",
    uf: ""
  });

  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (formulario.senha !== formulario.confirmarSenha) {
        setMensagem("As senhas não coincidem!");
        return;
    }

    try {
        setCarregando(true);
        setMensagem("");

        const dadosCliente = {
            nome: formulario.nome,
            cpf: formulario.cpf,
            email: formulario.email,
            telefone: formulario.telefone,
            nascimento: formulario.nascimento,
            senha: formulario.senha,
            cep: formulario.cep,
            rua: formulario.rua,
            numero: formulario.numero,
            bairro: formulario.bairro,
            cidade: formulario.cidade,
            uf: formulario.uf
        };

        await api.post("/cliente", dadosCliente);

        setMensagem("Cadastro realizado com sucesso!");

    } catch (erro) {
        console.error(erro);
        setMensagem("Não foi possível realizar o cadastro.");

    } finally {
        setCarregando(false);
    }
}

  return (
    <main className="cadastro-page">
      <section className="cadastro-container">

        <div className="cadastro-header">
          <span className="cadastro-icon">✦</span>
          <h1>Crie sua conta</h1>
          <p>Entre para o universo CosmoShop!</p>
        </div>

        <form onSubmit={handleSubmit}>

          <h2>Dados pessoais</h2>

          <div className="cadastro-grid">
            <div className="campo campo-full">
              <label>Nome completo</label>
              <input
                type="text"
                name="nome"
                value={formulario.nome}
                onChange={handleChange}
                placeholder="Digite seu nome completo"
                required
              />
            </div>

            <div className="campo">
              <label>CPF</label>
              <input
                type="text"
                name="cpf"
                value={formulario.cpf}
                onChange={handleChange}
                placeholder="000.000.000-00"
                required
              />
            </div>

            <div className="campo">
              <label>Telefone</label>
              <input
                type="tel"
                name="telefone"
                value={formulario.telefone}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
                required
              />
            </div>

            <div className="campo campo-full">
              <label>E-mail</label>
              <input
                type="email"
                name="email"
                value={formulario.email}
                onChange={handleChange}
                placeholder="seuemail@email.com"
                required
              />
            </div>

            <div className="campo campo-full">
              <label>Data de nascimento</label>
              <input
                type="date"
                name="nascimento"
                value={formulario.nascimento}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <h2>Endereço</h2>

          <div className="cadastro-grid">
            <div className="campo">
              <label>CEP</label>
              <input
                type="text"
                name="cep"
                value={formulario.cep}
                onChange={handleChange}
                placeholder="00000-000"
                required
              />
            </div>

            <div className="campo">
              <label>UF</label>
              <input
                type="text"
                name="uf"
                value={formulario.uf}
                onChange={handleChange}
                placeholder="SC"
                maxLength="2"
                required
              />
            </div>

            <div className="campo campo-full">
              <label>Rua</label>
              <input
                type="text"
                name="rua"
                value={formulario.rua}
                onChange={handleChange}
                placeholder="Nome da rua"
                required
              />
            </div>

            <div className="campo">
              <label>Número</label>
              <input
                type="text"
                name="numero"
                value={formulario.numero}
                onChange={handleChange}
                placeholder="Número"
                required
              />
            </div>

            <div className="campo">
              <label>Bairro</label>
              <input
                type="text"
                name="bairro"
                value={formulario.bairro}
                onChange={handleChange}
                placeholder="Seu bairro"
                required
              />
            </div>

            <div className="campo campo-full">
              <label>Cidade</label>
              <input
                type="text"
                name="cidade"
                value={formulario.cidade}
                onChange={handleChange}
                placeholder="Sua cidade"
                required
              />
            </div>
          </div>

          <h2>Segurança</h2>

          <div className="cadastro-grid">
            <div className="campo">
              <label>Senha</label>
              <input
                type="password"
                name="senha"
                value={formulario.senha}
                onChange={handleChange}
                placeholder="Crie uma senha"
                minLength="6"
                required
              />
            </div>

            <div className="campo">
              <label>Confirmar senha</label>
              <input
                type="password"
                name="confirmarSenha"
                value={formulario.confirmarSenha}
                onChange={handleChange}
                placeholder="Repita sua senha"
                minLength="6"
                required
              />
            </div>
          </div>

          {mensagem && (
            <p className="cadastro-mensagem">{mensagem}</p>
          )}

        <button
            type="submit"
            className="cadastro-button"
            disabled={carregando}
        >
                {carregando ? "Cadastrando..." : "Criar minha conta"}
        </button>

          <p className="cadastro-login">
            Já possui uma conta? <a href="/login">Faça login</a>
          </p>

        </form>
      </section>
    </main>
  );
}
