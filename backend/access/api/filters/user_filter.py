import django_filters
from access.models import User


class UserFilter(django_filters.FilterSet):
    """Filtro para o modelo User."""

    user_name = django_filters.CharFilter(lookup_expr="icontains")
    is_active = django_filters.BooleanFilter()
    is_staff = django_filters.BooleanFilter()
    first_access = django_filters.BooleanFilter()
    created_at_gte = django_filters.DateTimeFilter(
        field_name="created_at", lookup_expr="gte"
    )
    created_at_lte = django_filters.DateTimeFilter(
        field_name="created_at", lookup_expr="lte"
    )

    class Meta:
        model = User
        fields = ["user_name", "is_active", "is_staff", "first_access"]
