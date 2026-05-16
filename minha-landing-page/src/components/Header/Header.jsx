import { Lightning } from 'phosphor-react'
import './Header.css'
export default function Header() {
  return (
    <header className="header">
      <div className="logo-container">
        <Lightning className="logo-icon" size={32} />
        <h2 className="logo-text">Vortex<span></span></h2>
      </div>
      {/* Menu com efeito hover sutil */}
      <nav className="nav-links">
        <a href="#features" className="nav-item">Recursos</a>
        <a href="#about" className="nav-item">Sobre</a>
        <a href="#contact" className="nav-item">Contato</a>
      </nav>

      {/* Botão com efeito de elevação */}
      <button className="btn-header">Começar grátis</button>
    </header>
  )
}