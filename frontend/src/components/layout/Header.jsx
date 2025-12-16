import React from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <span className="logo-icon">💰</span>
          <span className="logo-text">Gestão Financeira</span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <button onClick={() => scrollToSection('funcionalidades')} className="nav-link">
            Funcionalidades
          </button>
          <button onClick={() => scrollToSection('beneficios')} className="nav-link">
            Benefícios
          </button>
          <button onClick={() => scrollToSection('seguranca')} className="nav-link">
            Segurança
          </button>
          <button onClick={() => scrollToSection('planos')} className="nav-link">
            Planos
          </button>
          <button onClick={() => scrollToSection('depoimentos')} className="nav-link">
            Depoimentos
          </button>
          <button className="btn btn-primary nav-cta">
            Começar Agora
          </button>
        </nav>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
