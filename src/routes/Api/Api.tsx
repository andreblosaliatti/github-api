import { useState } from "react";
import Header from "../../components/Header";
import "./style.css";
import { findUser, type GithubUser } from "../../services/githubService";

type FormData = {
  profile: string;
};

export default function Api() {
  const [formData, setFormData] = useState<FormData>({ profile: "" });
  const [user, setUser] = useState<GithubUser | null>(null);
  const [error, setError] = useState<string>("");

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const username = formData.profile.trim();

    setError("");
    setUser(null);

    if (!username) {
      setError("Informe um usuário.");
      return;
    }

    try {
      const response = await findUser(username);
      setUser(response.data);
    } catch (error: any) {
      if (error?.response?.status === 404) {
        setError("Usuário não encontrado.");
      } else {
        setError("Erro ao buscar usuário.");
      }
    }
  }

  return (
    <>
      <Header />

      <form onSubmit={handleFormSubmit}>
        <div className="search-container">
          <h2>Encontre um perfil Github</h2>

          <input
            name="profile"
            type="text"
            value={formData.profile}
            placeholder="Usuário GitHub"
            onChange={handleInputChange}
          />

          <button type="submit">Encontrar</button>
        </div>
      </form>

      <div className="result-container">
        {error && <h3>{error}</h3>}

        {user && (
          <div className="result-card">
            <div className="result-left">
              <img src={user.avatar_url} alt="Avatar" />
            </div>

            <div className="result-right">
              <h4>Informações</h4>

              <div className="info-line">
                <strong>Perfil:</strong>
                <a href={user.html_url} target="_blank" rel="noreferrer">
                  {user.html_url}
                </a>
              </div>

              <div className="info-line">
                <strong>Seguidores:</strong>
                <span>{user.followers}</span>
              </div>

              <div className="info-line">
                <strong>Localidade:</strong>
                <span>{user.location ?? "-"}</span>
              </div>

              <div className="info-line">
                <strong>Nome:</strong>
                <span>{user.name ?? user.login}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}