from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth.models import Group
from access.api.serializers.group_serializer import (
    CreateGroupSerializer,
    EditGroupSerializer,
    DeleteGroupSerializer
)


class CreateGroupView(APIView):
    """View para criar um novo grupo."""
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        serializer = CreateGroupSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            group = serializer.save()
            return Response(
                {
                    'message': 'Grupo criado com sucesso',
                    'group_id': group.id,
                    'name': group.name
                },
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class EditGroupView(APIView):
    """View para editar um grupo existente."""
    permission_classes = [IsAuthenticated]
    
    def put(self, request, group_id):
        try:
            group = Group.objects.get(id=group_id)
        except Group.DoesNotExist:
            return Response(
                {'error': 'Grupo não encontrado'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = EditGroupSerializer(
            group,
            data=request.data,
            partial=True,
            context={'request': request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'message': 'Grupo atualizado com sucesso'},
                status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class DeleteGroupView(APIView):
    """View para deletar um grupo."""
    permission_classes = [IsAuthenticated]
    
    def delete(self, request, group_id):
        try:
            group = Group.objects.get(id=group_id)
        except Group.DoesNotExist:
            return Response(
                {'error': 'Grupo não encontrado'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = DeleteGroupSerializer(
            group,
            context={'request': request}
        )
        group.delete()
        return Response(
            {'message': 'Grupo deletado com sucesso'},
            status=status.HTTP_200_OK
        )
