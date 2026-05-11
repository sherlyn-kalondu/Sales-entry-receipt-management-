from django.contrib.auth.models import Group
from django.core.management.base import BaseCommand

from apps.core.roles import SYSTEM_ROLES


class Command(BaseCommand):
    help = "Create default system roles as Django groups."

    def handle(self, *args, **options):
        for role_name in SYSTEM_ROLES:
            Group.objects.get_or_create(name=role_name)
        self.stdout.write(self.style.SUCCESS("System roles created or already present."))

