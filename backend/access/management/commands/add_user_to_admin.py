from django.contrib.auth.models import Group
from django.core.management.base import BaseCommand

from access.models import User


class Command(BaseCommand):
    help = "Adiciona um usuário específico ao grupo Admin"

    def add_arguments(self, parser):
        parser.add_argument(
            "username",
            type=str,
            help="Nome de usuário a ser adicionado ao grupo Admin",
        )

    def handle(self, *args, **options):
        username = options["username"]

        try:
            user = User.objects.get(user_name=username)
        except User.DoesNotExist:
            self.stdout.write(
                self.style.ERROR(f'Usuário "{username}" não encontrado')
            )
            return

        try:
            admin_group = Group.objects.get(name="Admin")
        except Group.DoesNotExist:
            self.stdout.write(self.style.ERROR('Grupo "Admin" não encontrado'))
            return

        if admin_group in user.groups.all():
            self.stdout.write(
                self.style.WARNING(
                    f'Usuário "{username}" já está no grupo Admin'
                )
            )
            return

        user.groups.add(admin_group)
        self.stdout.write(
            self.style.SUCCESS(
                f'Usuário "{username}" adicionado ao grupo Admin com sucesso'
            )
        )
