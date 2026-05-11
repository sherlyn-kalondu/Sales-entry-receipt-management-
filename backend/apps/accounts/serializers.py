from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.models import Group
from rest_framework import serializers

from apps.core.roles import SYSTEM_ROLES, get_user_role_names

User = get_user_model()


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        user = authenticate(username=attrs["username"], password=attrs["password"])
        if not user:
            raise serializers.ValidationError("Invalid username or password.")
        if not user.is_active:
            raise serializers.ValidationError("This account is inactive.")
        attrs["user"] = user
        return attrs


class UserSerializer(serializers.ModelSerializer):
    roles = serializers.ListField(child=serializers.CharField(), write_only=True, required=False)
    role_names = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "is_active",
            "is_staff",
            "is_superuser",
            "roles",
            "role_names",
        ]
        read_only_fields = ["is_superuser"]

    def get_role_names(self, obj):
        return get_user_role_names(obj)

    def validate_roles(self, value):
        invalid_roles = [role for role in value if role not in SYSTEM_ROLES]
        if invalid_roles:
            raise serializers.ValidationError(f"Invalid roles: {', '.join(invalid_roles)}")
        return value

    def create(self, validated_data):
        roles = validated_data.pop("roles", [])
        password = self.context["request"].data.get("password")
        if not password:
            raise serializers.ValidationError({"password": "Password is required."})
        user = User.objects.create_user(password=password, **validated_data)
        if roles:
            user.groups.set(Group.objects.filter(name__in=roles))
        return user

    def update(self, instance, validated_data):
        roles = validated_data.pop("roles", None)
        password = self.context["request"].data.get("password")
        for field, value in validated_data.items():
            setattr(instance, field, value)
        if password:
            instance.set_password(password)
        instance.save()
        if roles is not None:
            instance.groups.set(Group.objects.filter(name__in=roles))
        return instance
