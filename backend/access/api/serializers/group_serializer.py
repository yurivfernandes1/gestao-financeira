from django.contrib.auth.models import Group
from rest_framework import serializers


class CreateGroupSerializer(serializers.ModelSerializer):
    """Serializer para criar um novo grupo."""

    class Meta:
        model = Group
        fields = ["name"]

    def validate_name(self, value):
        """Valida se o grupo já existe."""
        if Group.objects.filter(name=value).exists():
            raise serializers.ValidationError(
                "Já existe um grupo com este nome"
            )
        return value

    def create(self, validated_data):
        """Cria um novo grupo."""
        group = Group.objects.create(**validated_data)
        return group


class EditGroupSerializer(serializers.ModelSerializer):
    """Serializer para editar um grupo existente."""

    class Meta:
        model = Group
        fields = ["name"]

    def update(self, instance, validated_data):
        """Atualiza um grupo."""
        instance.name = validated_data.get("name", instance.name)
        instance.save()
        return instance


class DeleteGroupSerializer(serializers.ModelSerializer):
    """Serializer para deletar um grupo."""

    class Meta:
        model = Group
        fields = []
