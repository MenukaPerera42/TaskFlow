export function profileDisplayName(email: string, displayName: unknown): string {
  if (typeof displayName === 'string' && displayName.trim()) {
    return displayName.trim();
  }
  const fallback = email.split('@')[0] || 'TaskFlow user';
  return fallback.charAt(0).toUpperCase() + fallback.slice(1);
}
