import Header from "../../components/Header";
import './style.css'

export default function Home(){
    return(
        <>
        <Header />
        <div className="home-container">
            <h1>Desafio GitHub API</h1>
            <p>DevSuperior - Escola de Programação</p>
            <a href="/api"><button>Começar</button></a>
        </div>
        </>
    )
}