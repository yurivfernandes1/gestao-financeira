from access.models import User
from django.contrib.auth.models import Group
from rest_framework import serializers


class UserSerializer(serializers.ModelSerializer):
    """Serializer para listar usuários."""

    groups = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "user_name",
            "last_login",
            "first_access",
            "created_at",
            "updated_at",
            "is_active",
            "is_staff",
            "groups",
        ]

    def get_groups(self, obj):
        """Retorna a lista de grupos do usuário."""
        return list(obj.groups.values_list("name", flat=True))


class CreateUserSerializer(serializers.ModelSerializer):
    """Serializer para criar um novo usuário."""

    password = serializers.CharField(
        write_only=True, required=True, style={"input_type": "password"}
    )
    password_confirm = serializers.CharField(
        write_only=True, required=True, style={"input_type": "password"}
    )
    groups = serializers.ListField(
        child=serializers.CharField(), required=False, write_only=True
    )

    class Meta:
        model = User
        fields = [
            "user_name",
            "password",
            "password_confirm",
            "is_active",
            "groups",
        ]
        extra_kwargs = {"is_active": {"default": True}}

    def validate(self, data):
        """Valida se as senhas coincidem."""
        if data["password"] != data["password_confirm"]:
            raise serializers.ValidationError(
                {"password": "As senhas não coincidem"}
            )
        return data

    def create(self, validated_data):
        """Cria um novo usuário."""
        validated_data.pop("password_confirm")
        groups_data = validated_data.pop("groups", [])

        user = User.objects.create_user(
            user_name=validated_data["user_name"],
            password=validated_data["password"],
            is_active=validated_data.get("is_active", True),
        )

        # Adiciona o usuário aos grupos
        if groups_data:
            for group_name in groups_data:
                try:
                    group = Group.objects.get(name=group_name)
                    user.groups.add(group)
                except Group.DoesNotExist:
                    pass

        # Por padrão, adiciona ao grupo "Comum" se não especificado
        if not groups_data:
            try:
                common_group = Group.objects.get(name="Comum")
                user.groups.add(common_group)
            except Group.DoesNotExist:
                pass

        return user


class EditUserSerializer(serializers.ModelSerializer):
    """Serializer para editar um usuário existente."""

    password = serializers.CharField(
        write_only=True, required=False, style={"input_type": "password"}
    )
    groups = serializers.ListField(
        child=serializers.CharField(), required=False, write_only=True
    )

    class Meta:
        model = User
        fields = [
            "user_name",
            "password",
            "is_active",
            "first_access",
            "groups",
        ]

    def update(self, instance, validated_data):
        """Atualiza um usuário."""
        password = validated_data.pop("password", None)
        groups_data = validated_data.pop("groups", None)

        # Atualiza campos básicos
        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        # Atualiza senha se fornecida
        if password:
            instance.set_password(password)

        # Atualiza grupos se fornecidos
        if groups_data is not None:
            instance.groups.clear()
            for group_name in groups_data:
                try:
                    group = Group.objects.get(name=group_name)
                    instance.groups.add(group)
                except Group.DoesNotExist:
                    pass

        instance.save()
        return instance


class DeleteUserSerializer(serializers.ModelSerializer):
    """Serializer para desativar um usuário."""

    class Meta:
        model = User
        fields = ["is_active"]

    def update(self, instance, validated_data):
        """Desativa o usuário."""
        instance.is_active = False
        instance.save()
        return instance
