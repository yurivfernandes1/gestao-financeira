from django.db import models
from django.utils import timezone
from .user import User


class LoginLog(models.Model):
    """Modelo para registrar logs de login dos usuários."""
    
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='login_logs',
        verbose_name='Usuário'
    )
    timestamp = models.DateTimeField(
        default=timezone.now,
        verbose_name='Data e hora'
    )
    
    class Meta:
        verbose_name = 'Log de login'
        verbose_name_plural = 'Logs de login'
        db_table = 'access_login_log'
        ordering = ['-timestamp']
    
    def __str__(self):
        return f'{self.user.user_name} - {self.timestamp}'
