from django.contrib.auth import authenticate
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken


class LoginView(APIView):
    """View para autenticação de usuários."""

    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        if not username or not password:
            return Response(
                {"error": "Username e password são obrigatórios"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user = authenticate(username=username, password=password)

        if user is None:
            return Response(
                {"error": "Credenciais inválidas"},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        if not user.is_active:
            return Response(
                {"error": "Usuário inativo"},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        # Atualizar last_login
        from django.utils import timezone

        user.last_login = timezone.now()
        user.first_access = False
        user.save()

        # Criar tokens JWT
        refresh = RefreshToken.for_user(user)

        # Obter grupos do usuário
        groups = list(user.groups.values_list("name", flat=True))

        return Response(
            {
                "token": str(refresh.access_token),
                "refresh": str(refresh),
                "user": {
                    "id": user.id,
                    "username": user.user_name,
                    "is_staff": user.is_staff,
                    "groups": groups,
                },
            },
            status=status.HTTP_200_OK,
        )


class ChangePasswordView(APIView):
    """View para alteração de senha do usuário autenticado."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        old_password = request.data.get("old_password")
        new_password = request.data.get("new_password")

        if not old_password or not new_password:
            return Response(
                {"error": "Senha antiga e nova senha são obrigatórias"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user = request.user

        if not user.check_password(old_password):
            return Response(
                {"error": "Senha antiga incorreta"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user.set_password(new_password)
        user.save()

        return Response(
            {"message": "Senha alterada com sucesso"},
            status=status.HTTP_200_OK,
        )


class LogoutView(APIView):
    """View para logout (blacklist do refresh token)."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            refresh_token = request.data.get("refresh")
            if refresh_token:
                token = RefreshToken(refresh_token)
                token.blacklist()
            return Response(
                {"message": "Logout realizado com sucesso"},
                status=status.HTTP_200_OK,
            )
        except Exception:
            return Response(
                {"error": "Token inválido"},
                status=status.HTTP_400_BAD_REQUEST,
            )
