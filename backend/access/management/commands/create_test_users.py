from django.contrib.auth.models import Group
from django.core.management.base import BaseCommand

from access.models import User


class Command(BaseCommand):
    help = "Cria 5 usuários de teste do grupo COMUM, desativados"

    def handle(self, *args, **options):
        try:
            comum_group = Group.objects.get(name="Comum")
        except Group.DoesNotExist:
            self.stdout.write(self.style.ERROR('Grupo "Comum" não encontrado'))
            return

        test_users = [
            {"username": "usuario_teste1", "password": "teste123"},
            {"username": "usuario_teste2", "password": "teste123"},
            {"username": "usuario_teste3", "password": "teste123"},
            {"username": "usuario_teste4", "password": "teste123"},
            {"username": "usuario_teste5", "password": "teste123"},
        ]

        created_count = 0
        existing_count = 0

        for user_data in test_users:
            username = user_data["username"]
            password = user_data["password"]

            if User.objects.filter(user_name=username).exists():
                self.stdout.write(
                    self.style.WARNING(f'Usuário "{username}" já existe')
                )
                existing_count += 1
                continue

            user = User.objects.create_user(
                user_name=username, password=password, is_active=False
            )
            user.groups.add(comum_group)
            created_count += 1

            self.stdout.write(
                self.style.SUCCESS(
                    f'Usuário "{username}" criado com sucesso (desativado)'
                )
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"\nResumo: {created_count} usuário(s) criado(s), "
                f"{existing_count} já existia(m)"
            )
        )
