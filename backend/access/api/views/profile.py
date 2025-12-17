from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from access.models import Profile, User
from access.api.serializers.profile_serializer import (
    CreateProfileSerializer,
    EditProfileSerializer,
    DeleteProfileSerializer
)


class CreateProfileView(APIView):
    """View para criar um novo perfil."""
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        serializer = CreateProfileSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            profile = serializer.save()
            return Response(
                {
                    'message': 'Perfil criado com sucesso',
                    'profile_id': profile.id,
                    'user_name': profile.user.user_name
                },
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class EditProfileView(APIView):
    """View para editar um perfil existente."""
    permission_classes = [IsAuthenticated]
    
    def put(self, request, profile_id):
        try:
            profile = Profile.objects.get(id=profile_id)
        except Profile.DoesNotExist:
            return Response(
                {'error': 'Perfil não encontrado'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = EditProfileSerializer(
            profile,
            data=request.data,
            partial=True,
            context={'request': request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'message': 'Perfil atualizado com sucesso'},
                status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class DeleteProfileView(APIView):
    """View para deletar um perfil."""
    permission_classes = [IsAuthenticated]
    
    def delete(self, request, profile_id):
        try:
            profile = Profile.objects.get(id=profile_id)
        except Profile.DoesNotExist:
            return Response(
                {'error': 'Perfil não encontrado'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = DeleteProfileSerializer(
            profile,
            context={'request': request}
        )
        profile.delete()
        return Response(
            {'message': 'Perfil deletado com sucesso'},
            status=status.HTTP_200_OK
        )
