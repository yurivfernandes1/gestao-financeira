from django.db import models
from django.utils import timezone
from .user import User


class Profile(models.Model):
    """Modelo de perfil do usuário."""
    
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile',
        verbose_name='Usuário'
    )
    cep = models.CharField(
        max_length=9,
        blank=True,
        null=True,
        verbose_name='CEP'
    )
    first_name = models.CharField(
        max_length=150,
        blank=True,
        verbose_name='Primeiro nome'
    )
    full_name = models.CharField(
        max_length=255,
        blank=True,
        verbose_name='Nome completo'
    )
    phone = models.CharField(
        max_length=20,
        blank=True,
        null=True,
        verbose_name='Telefone'
    )
    photo = models.ImageField(
        upload_to='profiles/photos/',
        blank=True,
        null=True,
        verbose_name='Foto'
    )
    photo_blob = models.BinaryField(
        blank=True,
        null=True,
        verbose_name='Foto (blob)'
    )
    photo_mime = models.CharField(
        max_length=100,
        blank=True,
        null=True,
        verbose_name='Tipo MIME da foto'
    )
    photo_name = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        verbose_name='Nome da foto'
    )
    created_at = models.DateTimeField(
        default=timezone.now,
        verbose_name='Criado em'
    )
    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name='Atualizado em'
    )
    
    class Meta:
        verbose_name = 'Perfil'
        verbose_name_plural = 'Perfis'
        db_table = 'access_profile'
        ordering = ['-created_at']
    
    def __str__(self):
        return f'Perfil de {self.user.user_name}'
