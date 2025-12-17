from django.urls import path

from . import views

app_name = "access"

urlpatterns = [
    # User URLs
    path("users/create/", views.CreateUserView.as_view(), name="create-user"),
    path(
        "users/<int:user_id>/edit/",
        views.EditUserView.as_view(),
        name="edit-user",
    ),
    path(
        "users/<int:user_id>/delete/",
        views.DeleteUserView.as_view(),
        name="delete-user",
    ),
    # Profile URLs
    path(
        "profiles/create/",
        views.CreateProfileView.as_view(),
        name="create-profile",
    ),
    path(
        "profiles/<int:profile_id>/edit/",
        views.EditProfileView.as_view(),
        name="edit-profile",
    ),
    path(
        "profiles/<int:profile_id>/delete/",
        views.DeleteProfileView.as_view(),
        name="delete-profile",
    ),
    # Group URLs
    path(
        "groups/create/", views.CreateGroupView.as_view(), name="create-group"
    ),
    path(
        "groups/<int:group_id>/edit/",
        views.EditGroupView.as_view(),
        name="edit-group",
    ),
    path(
        "groups/<int:group_id>/delete/",
        views.DeleteGroupView.as_view(),
        name="delete-group",
    ),
]
