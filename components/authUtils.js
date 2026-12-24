const ROLE_RANK = { student: 0, teacher: 1, admin: 2 };

function rankOf(role) {
  return ROLE_RANK[role] ?? -1;
}

export function canAccess(userRole, requiredRole) {
  if (!userRole || !requiredRole) return false;
  return rankOf(userRole) >= rankOf(requiredRole);
}

export { ROLE_RANK, rankOf };
