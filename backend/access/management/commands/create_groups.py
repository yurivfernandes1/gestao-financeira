from django.contrib.auth.models import Group
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Cria os grupos de usuários padrão (Admin e Comum)"

    def handle(self, *args, **kwargs):
        """Cria os grupos Admin e Comum."""
        groups = ["Admin", "Comum"]

        for group_name in groups:
            group, created = Group.objects.get_or_create(name=group_name)
            if created:
                self.stdout.write(
                    self.style.SUCCESS(
                        f'Grupo "{group_name}" criado com sucesso'
                    )
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Grupo "{group_name}" já existe')
                )

        self.stdout.write(self.style.SUCCESS("Comando executado com sucesso"))
