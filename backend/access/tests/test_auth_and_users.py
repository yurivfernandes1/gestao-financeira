from django.contrib.auth.models import Group
from django.test import TestCase
from rest_framework import status
from rest_framework.test import APIClient

from access.models import User


class AuthenticationTestCase(TestCase):
    """Testes para autenticação de usuários."""

    def setUp(self):
        """Configuração inicial para os testes."""
        self.client = APIClient()

        # Criar grupo Comum
        self.comum_group = Group.objects.create(name="Comum")
        self.admin_group = Group.objects.create(name="Admin")

        # Criar usuário de teste
        self.test_user = User.objects.create_user(
            user_name="testuser", password="testpass123", is_active=True
        )
        self.test_user.groups.add(self.comum_group)

        # Criar usuário admin
        self.admin_user = User.objects.create_user(
            user_name="admin", password="adminpass123", is_active=True
        )
        self.admin_user.groups.add(self.admin_group)

    def test_login_success(self):
        """Testa login com credenciais válidas."""
        response = self.client.post(
            "/api/access/login/",
            {"username": "testuser", "password": "testpass123"},
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.data)
        self.assertIn("user", response.data)
        self.assertEqual(response.data["user"]["username"], "testuser")

    def test_login_invalid_credentials(self):
        """Testa login com credenciais inválidas."""
        response = self.client.post(
            "/api/access/login/",
            {"username": "testuser", "password": "wrongpassword"},
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_login_inactive_user(self):
        """Testa login com usuário inativo."""
        self.test_user.is_active = False
        self.test_user.save()

        response = self.client.post(
            "/api/access/login/",
            {"username": "testuser", "password": "testpass123"},
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_change_password_success(self):
        """Testa alteração de senha com sucesso."""
        # Fazer login
        login_response = self.client.post(
            "/api/access/login/",
            {"username": "testuser", "password": "testpass123"},
        )
        token = login_response.data["token"]

        # Alterar senha
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")
        response = self.client.post(
            "/api/access/change-password/",
            {"old_password": "testpass123", "new_password": "newpass456"},
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        # Verificar se a nova senha funciona
        self.client.credentials()
        login_response = self.client.post(
            "/api/access/login/",
            {"username": "testuser", "password": "newpass456"},
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)

    def test_change_password_wrong_old_password(self):
        """Testa alteração de senha com senha antiga incorreta."""
        # Fazer login
        login_response = self.client.post(
            "/api/access/login/",
            {"username": "testuser", "password": "testpass123"},
        )
        token = login_response.data["token"]

        # Tentar alterar senha com senha antiga errada
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")
        response = self.client.post(
            "/api/access/change-password/",
            {"old_password": "wrongpass", "new_password": "newpass456"},
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class UserManagementTestCase(TestCase):
    """Testes para gerenciamento de usuários."""

    def setUp(self):
        """Configuração inicial para os testes."""
        self.client = APIClient()

        # Criar grupos
        self.comum_group = Group.objects.create(name="Comum")
        self.admin_group = Group.objects.create(name="Admin")

        # Criar usuário admin
        self.admin_user = User.objects.create_user(
            user_name="admin", password="adminpass123", is_active=True
        )
        self.admin_user.groups.add(self.admin_group)

        # Criar usuário comum
        self.comum_user = User.objects.create_user(
            user_name="comum", password="comumpass123", is_active=True
        )
        self.comum_user.groups.add(self.comum_group)

        # Login como admin
        login_response = self.client.post(
            "/api/access/login/",
            {"username": "admin", "password": "adminpass123"},
        )
        self.admin_token = login_response.data["token"]

    def test_list_users_as_admin(self):
        """Testa listagem de usuários como admin."""
        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {self.admin_token}"
        )
        response = self.client.get("/api/access/users/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        self.assertGreaterEqual(len(response.data), 2)

    def test_list_users_as_non_admin(self):
        """Testa listagem de usuários como não-admin (deve falhar)."""
        # Login como usuário comum
        login_response = self.client.post(
            "/api/access/login/",
            {"username": "comum", "password": "comumpass123"},
        )
        comum_token = login_response.data["token"]

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {comum_token}")
        response = self.client.get("/api/access/users/")
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_generate_password_as_admin(self):
        """Testa geração de senha como admin."""
        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {self.admin_token}"
        )
        response = self.client.post(
            f"/api/access/users/{self.comum_user.id}/generate-password/"
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("new_password", response.data)
        self.assertGreater(len(response.data["new_password"]), 8)

    def test_update_user_as_admin(self):
        """Testa atualização de usuário como admin."""
        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {self.admin_token}"
        )
        response = self.client.put(
            f"/api/access/users/{self.comum_user.id}/",
            {"is_active": False},
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        # Verificar se foi atualizado
        self.comum_user.refresh_from_db()
        self.assertFalse(self.comum_user.is_active)
