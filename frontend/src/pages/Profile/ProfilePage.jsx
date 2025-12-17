import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/auth.service';
import './ProfilePage.css';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (newPassword.length < 6) {
      setError('A nova senha deve ter no mínimo 6 caracteres');
      return;
    }

    setLoading(true);

    try {
      await authService.changePassword(oldPassword, newPassword);
      setSuccess('Senha alterada com sucesso!');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.error || err.message || 'Erro ao alterar senha');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>Meu Perfil</h1>
          <p>Gerencie suas informações e configurações</p>
        </div>

        <div className="profile-content">
          <div className="profile-card">
            <h2 className="card-title">Informações do Usuário</h2>
            
            <div className="info-group">
              <div className="info-label">Nome de Usuário</div>
              <div className="info-value">{user.username}</div>
            </div>

            <div className="info-group">
              <div className="info-label">Tipo de Conta</div>
              <div className="info-value">
                {user.is_staff ? 'Administrador' : 'Usuário'}
              </div>
            </div>

            {user.groups && user.groups.length > 0 && (
              <div className="info-group">
                <div className="info-label">Grupos</div>
                <div className="info-value">{user.groups.join(', ')}</div>
              </div>
            )}

            {user.is_staff && (
              <button
                className="btn-secondary"
                onClick={() => navigate('/users')}
              >
                Gerenciar Usuários
              </button>
            )}

            <button className="btn-secondary" onClick={handleLogout}>
              Sair
            </button>
          </div>

          <div className="profile-card">
            <h2 className="card-title">Alterar Senha</h2>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <form onSubmit={handleChangePassword}>
              <div className="form-group">
                <label htmlFor="oldPassword" className="form-label">
                  Senha Atual
                </label>
                <input
                  type="password"
                  id="oldPassword"
                  className="form-input"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Digite sua senha atual"
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="newPassword" className="form-label">
                  Nova Senha
                </label>
                <input
                  type="password"
                  id="newPassword"
                  className="form-input"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Digite sua nova senha"
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirmar Nova Senha
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  className="form-input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirme sua nova senha"
                  required
                  disabled={loading}
                />
              </div>

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Alterando...' : 'Alterar Senha'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
