import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import authService from '../../services/auth.service';
import userService from '../../services/user.service';
import Table from '../../components/common/Table';
import './UsersPage.css';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedData, setEditedData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Verificar se o usuário é admin
    if (!authService.isAdmin()) {
      navigate('/profile');
      return;
    }

    loadUsers();
  }, [navigate]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getAll();
      setUsers(data);
      setError('');
    } catch (err) {
      setError(err.error || err.message || 'Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (id) => {
    const user = users.find((u) => u.id === id);
    setEditingId(id);
    setEditedData({ ...user });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditedData({});
  };

  const handleSave = async (id) => {
    try {
      setError('');
      setSuccess('');
      await userService.update(id, editedData);
      setSuccess('Usuário atualizado com sucesso!');
      setEditingId(null);
      setEditedData({});
      await loadUsers();
    } catch (err) {
      setError(err.error || err.message || 'Erro ao atualizar usuário');
    }
  };

  const handleGeneratePassword = async (id) => {
    try {
      setError('');
      setSuccess('');
      const response = await userService.generatePassword(id);
      setNewPassword(response.new_password);
      setShowPasswordModal(true);
      await loadUsers();
    } catch (err) {
      setError(err.error || err.message || 'Erro ao gerar senha');
    }
  };

  const handleChange = (field, value) => {
    setEditedData((prev) => ({ ...prev, [field]: value }));
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString('pt-BR');
  };

  const columns = [
    {
      key: 'id',
      label: 'ID',
      render: (row) => row.id,
    },
    {
      key: 'user_name',
      label: 'Nome de Usuário',
      render: (row, isEditing) =>
        isEditing ? (
          <input
            type="text"
            className="table-input"
            value={editedData.user_name || ''}
            onChange={(e) => handleChange('user_name', e.target.value)}
          />
        ) : (
          row.user_name
        ),
    },
    {
      key: 'is_active',
      label: 'Status',
      render: (row, isEditing) =>
        isEditing ? (
          <select
            className="table-select"
            value={editedData.is_active ? 'true' : 'false'}
            onChange={(e) => handleChange('is_active', e.target.value === 'true')}
          >
            <option value="true">Ativo</option>
            <option value="false">Inativo</option>
          </select>
        ) : (
          <span className={`status-badge ${row.is_active ? 'status-active' : 'status-inactive'}`}>
            {row.is_active ? 'Ativo' : 'Inativo'}
          </span>
        ),
    },
    {
      key: 'is_staff',
      label: 'Staff',
      render: (row, isEditing) =>
        isEditing ? (
          <input
            type="checkbox"
            className="table-checkbox"
            checked={editedData.is_staff || false}
            onChange={(e) => handleChange('is_staff', e.target.checked)}
          />
        ) : (
          <span>{row.is_staff ? 'Sim' : 'Não'}</span>
        ),
    },
    {
      key: 'first_access',
      label: 'Primeiro Acesso',
      render: (row) => (row.first_access ? 'Sim' : 'Não'),
    },
    {
      key: 'groups',
      label: 'Grupos',
      render: (row) => (row.groups && row.groups.length > 0 ? row.groups.join(', ') : '-'),
    },
    {
      key: 'last_login',
      label: 'Último Login',
      render: (row) => formatDate(row.last_login),
    },
    {
      key: 'created_at',
      label: 'Criado Em',
      render: (row) => formatDate(row.created_at),
    },
    {
      key: 'actions',
      label: 'Senha',
      render: (row, isEditing) =>
        !isEditing && (
          <button
            className="btn-sm btn-password"
            onClick={() => handleGeneratePassword(row.id)}
          >
            Gerar Senha
          </button>
        ),
    },
  ];

  if (loading) {
    return (
      <div className="users-page">
        <div className="users-container">
          <div className="loading-message">Carregando usuários...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="users-page">
      <div className="users-container">
        <div className="users-header">
          <h1>Gerenciamento de Usuários</h1>
          <button className="btn-back" onClick={() => navigate('/profile')}>
            <FiArrowLeft />
            Voltar ao Perfil
          </button>
        </div>

        <div className="users-content">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <Table
            columns={columns}
            data={users}
            editable={true}
            editingId={editingId}
            onEdit={handleEdit}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      </div>

      {showPasswordModal && (
        <div className="password-modal" onClick={() => setShowPasswordModal(false)}>
          <div className="password-modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="password-modal-header">Nova Senha Gerada</h2>

            <div className="password-warning">
              ⚠️ <strong>Importante:</strong> Copie esta senha agora! Ela não será exibida novamente.
            </div>

            <div className="password-display">
              <div className="password-label">Senha gerada:</div>
              <div className="password-value">{newPassword}</div>
            </div>

            <div className="password-modal-actions">
              <button
                className="btn-primary"
                onClick={() => {
                  navigator.clipboard.writeText(newPassword);
                  setSuccess('Senha copiada para a área de transferência!');
                }}
              >
                Copiar Senha
              </button>
              <button className="btn-secondary" onClick={() => setShowPasswordModal(false)}>
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
