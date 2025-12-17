import secrets
import string

from access.api.serializers.user_serializer import (
    CreateUserSerializer,
    DeleteUserSerializer,
    EditUserSerializer,
    UserSerializer,
)
from access.models import User
from django.contrib.auth.models import Group
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView


class CreateUserView(APIView):
    """View para criar um novo usuário."""

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = CreateUserSerializer(
            data=request.data, context={"request": request}
        )
        if serializer.is_valid():
            user = serializer.save()
            return Response(
                {
                    "message": "Usuário criado com sucesso",
                    "user_id": user.id,
                    "user_name": user.user_name,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class EditUserView(APIView):
    """View para editar um usuário existente."""

    permission_classes = [IsAuthenticated]

    def put(self, request, user_id):
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response(
                {"error": "Usuário não encontrado"},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = EditUserSerializer(
            user, data=request.data, partial=True, context={"request": request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Usuário atualizado com sucesso"},
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class DeleteUserView(APIView):
    """View para deletar (desativar) um usuário."""

    permission_classes = [IsAuthenticated]

    def delete(self, request, user_id):
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response(
                {"error": "Usuário não encontrado"},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = DeleteUserSerializer(
            user,
            data={"is_active": False},
            partial=True,
            context={"request": request},
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Usuário desativado com sucesso"},
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ListUsersView(APIView):
    """View para listar todos os usuários (somente Admin)."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Verificar se o usuário é admin
        if not request.user.groups.filter(name="Admin").exists():
            return Response(
                {"error": "Você não tem permissão para acessar esta página"},
                status=status.HTTP_403_FORBIDDEN,
            )

        users = User.objects.all().order_by("-created_at")
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class GeneratePasswordView(APIView):
    """View para gerar uma nova senha para um usuário (somente Admin)."""

    permission_classes = [IsAuthenticated]

    def post(self, request, user_id):
        # Verificar se o usuário é admin
        if not request.user.groups.filter(name="Admin").exists():
            return Response(
                {"error": "Você não tem permissão para realizar esta ação"},
                status=status.HTTP_403_FORBIDDEN,
            )

        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response(
                {"error": "Usuário não encontrado"},
                status=status.HTTP_404_NOT_FOUND,
            )

        # Gerar senha aleatória
        alphabet = string.ascii_letters + string.digits + "!@#$%"
        new_password = "".join(secrets.choice(alphabet) for i in range(12))

        user.set_password(new_password)
        user.first_access = True
        user.save()

        return Response(
            {
                "message": "Senha gerada com sucesso",
                "new_password": new_password,
            },
            status=status.HTTP_200_OK,
        )
