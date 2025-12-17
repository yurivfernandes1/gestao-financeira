import React, { useEffect, useState } from 'react';
import { FiMenu, FiX, FiLogIn, FiUser, FiUsers, FiLogOut, FiChevronDown } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import authService from '../../services/auth.service';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Verificar se há usuário logado
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const scrollToSection = (sectionId) => {
    // Se não estiver na landing page, navegar primeiro
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const handleLogin = () => {
    navigate('/login');
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
    navigate('/');
  };

  const handleNavigate = (path) => {
    navigate(path);
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
  };

  const getUserInitial = () => {
    return user?.username?.charAt(0).toUpperCase() || 'U';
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

          {!user ? (
            <button onClick={handleLogin} className="btn btn-secondary">
              <FiLogIn style={{ marginRight: '5px' }} />
              Entrar
            </button>
          ) : (
            <div className="user-menu">
              <button className="user-button" onClick={toggleDropdown}>
                <div className="user-icon">{getUserInitial()}</div>
                <span>{user.username}</span>
                <FiChevronDown />
              </button>
              <div className={`user-dropdown ${isDropdownOpen ? 'open' : ''}`}>
                <button className="dropdown-item" onClick={() => handleNavigate('/dashboard')}>
                  <FiUser />
                  Meu Perfil
                </button>
                {authService.isAdmin() && (
                  <>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item" onClick={() => handleNavigate('/users')}>
                      <FiUsers />
                      Administração
                    </button>
                  </>
                )}
                <div className="dropdown-divider"></div>
                <button className="dropdown-item danger" onClick={handleLogout}>
                  <FiLogOut />
                  Sair
                </button>
              </div>
            </div>
          )}
        </nav>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
