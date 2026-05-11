from .models import AuditLog


def log_audit_event(action, entity_type, entity_id, description, actor="", metadata=None):
    AuditLog.objects.create(
        actor=actor,
        action=action,
        entity_type=entity_type,
        entity_id=str(entity_id),
        description=description,
        metadata=metadata or {},
    )

