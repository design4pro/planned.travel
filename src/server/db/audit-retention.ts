/** Tenant audit retention: owner-confirms default, aligned with the platform audit log. */
export const TENANT_AUDIT_RETENTION_DAYS = 400
/** A subselect bounds ids without binding one SQL parameter per id. */
export const TENANT_AUDIT_PRUNE_BATCH_SIZE = 200
/** Module ceiling: 50,000 rows across workspaces; the weekly scheduler supplies 200 batches. */
export const TENANT_AUDIT_PRUNE_MAX_BATCHES = 250

export function tenantAuditCutoff(now: Date): Date {
  return new Date(now.getTime() - TENANT_AUDIT_RETENTION_DAYS * 86_400_000)
}
