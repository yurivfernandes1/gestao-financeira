from access.models import Profile, User
from rest_framework import serializers


class CreateProfileSerializer(serializers.ModelSerializer):
    """Serializer para criar um novo perfil."""

    user_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Profile
        fields = [
            "user_id",
            "cep",
            "first_name",
            "full_name",
            "phone",
            "photo",
            "photo_blob",
            "photo_mime",
            "photo_name",
        ]

    def validate_user_id(self, value):
        """Valida se o usuário existe."""
        try:
            User.objects.get(id=value)
        except User.DoesNotExist:
            raise serializers.ValidationError("Usuário não encontrado")
        return value

    def validate(self, data):
        """Valida se já existe um perfil para o usuário."""
        user_id = data.get("user_id")
        if Profile.objects.filter(user_id=user_id).exists():
            raise serializers.ValidationError(
                {"user_id": "Este usuário já possui um perfil"}
            )
        return data

    def create(self, validated_data):
        """Cria um novo perfil."""
        user_id = validated_data.pop("user_id")
        user = User.objects.get(id=user_id)

        profile = Profile.objects.create(user=user, **validated_data)
        return profile


class EditProfileSerializer(serializers.ModelSerializer):
    """Serializer para editar um perfil existente."""

    class Meta:
        model = Profile
        fields = [
            "cep",
            "first_name",
            "full_name",
            "phone",
            "photo",
            "photo_blob",
            "photo_mime",
            "photo_name",
        ]

    def update(self, instance, validated_data):
        """Atualiza um perfil."""
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance


class DeleteProfileSerializer(serializers.ModelSerializer):
    """Serializer para deletar um perfil."""

    class Meta:
        model = Profile
        fields = []
