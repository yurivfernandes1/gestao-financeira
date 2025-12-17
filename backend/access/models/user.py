from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models
from django.utils import timezone


class UserManager(BaseUserManager):
    """Manager personalizado para o modelo User."""
    
    def create_user(self, user_name, password=None, **extra_fields):
        """Cria e retorna um usuário comum."""
        if not user_name:
            raise ValueError('O campo user_name deve ser preenchido')
        
        user = self.model(user_name=user_name, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user
    
    def create_superuser(self, user_name, password=None, **extra_fields):
        """Cria e retorna um superusuário."""
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)
        
        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser deve ter is_staff=True.')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser deve ter is_superuser=True.')
        
        return self.create_user(user_name, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    """Modelo customizado de usuário."""
    
    user_name = models.CharField(
        max_length=150,
        unique=True,
        verbose_name='Nome de usuário'
    )
    last_login = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name='Último login'
    )
    first_access = models.BooleanField(
        default=True,
        verbose_name='Primeiro acesso'
    )
    created_at = models.DateTimeField(
        default=timezone.now,
        verbose_name='Criado em'
    )
    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name='Atualizado em'
    )
    created_by = models.ForeignKey(
        'self',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='users_created',
        verbose_name='Criado por'
    )
    is_active = models.BooleanField(
        default=True,
        verbose_name='Ativo'
    )
    is_staff = models.BooleanField(
        default=False,
        verbose_name='Membro da equipe'
    )
    
    objects = UserManager()
    
    USERNAME_FIELD = 'user_name'
    REQUIRED_FIELDS = []
    
    class Meta:
        verbose_name = 'Usuário'
        verbose_name_plural = 'Usuários'
        db_table = 'access_user'
        ordering = ['-created_at']
    
    def __str__(self):
        return self.user_name
