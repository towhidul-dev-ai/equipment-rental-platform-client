import { apiFetch } from "./apiFetch";

export type UserRole = "customer" | "owner" | "admin";

export async function updateUserRole(
  id: string,
  role: UserRole
) {
  return apiFetch(`/user/${id}/role`, {
    method: "PATCH",
    body: JSON.stringify({ role }),
  });
}

