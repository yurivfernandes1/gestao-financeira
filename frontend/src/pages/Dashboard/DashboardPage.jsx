import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiUsers } from 'react-icons/fi';
import authService from '../../services/auth.service';
import './DashboardPage.css';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="welcome-card">
          <div className="welcome-icon">👋</div>
          <h1 className="welcome-title">
            Seja bem-vindo
            <span className="welcome-name">{user.username}</span>
          </h1>
          <p className="welcome-subtitle">
            É ótimo ter você aqui! Estamos prontos para ajudá-lo a gerenciar suas finanças de forma inteligente.
          </p>

          <div className="dashboard-actions">
            <button
              className="btn-dashboard btn-primary-dashboard"
              onClick={() => navigate('/profile')}
            >
              <FiUser />
              Meu Perfil
            </button>

            {authService.isAdmin() && (
              <button
                className="btn-dashboard btn-secondary-dashboard"
                onClick={() => navigate('/users')}
              >
                <FiUsers />
                Gerenciar Usuários
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
