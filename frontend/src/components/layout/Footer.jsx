import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">💰</span>
              <span className="logo-text">Gestão Financeira</span>
            </div>
            <p className="footer-description">
              Controle suas finanças de forma inteligente e segura.
              Economize, planeje e alcance seus objetivos financeiros.
            </p>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Navegação</h3>
            <ul className="footer-links">
              <li>
                <button onClick={() => scrollToSection('funcionalidades')}>
                  Funcionalidades
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('beneficios')}>
                  Benefícios
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('seguranca')}>
                  Segurança
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('planos')}>
                  Planos
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Suporte</h3>
            <ul className="footer-links">
              <li>
                <button onClick={() => scrollToSection('faq')}>
                  FAQ
                </button>
              </li>
              <li>
                <button>Termos de Uso</button>
              </li>
              <li>
                <button>Política de Privacidade</button>
              </li>
              <li>
                <button>Contato</button>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Redes Sociais</h3>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="GitHub">
                <FiGithub size={24} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <FiLinkedin size={24} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <FiTwitter size={24} />
              </a>
              <a href="#" className="social-link" aria-label="Email">
                <FiMail size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Gestão Financeira. Todos os direitos reservados.
          </p>
          <p className="footer-ai-credit">
            Desenvolvido com auxílio de Inteligência Artificial
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
