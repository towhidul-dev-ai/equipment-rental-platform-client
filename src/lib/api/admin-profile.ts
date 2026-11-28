// const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// export interface AdminProfile {
//   name: string;
//   email: string;
//   image: string;
//   phone: string;
//   address: string;
// }

// async function request<T>(
//   method: "GET" | "PATCH",
//   body?: Partial<AdminProfile>
// ): Promise<T> {
//   const response = await fetch(`${API_URL}/api/admin/profile`, {
//     method,
//     credentials: "include",
//     cache: "no-store",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: body ? JSON.stringify(body) : undefined,
//   });

//   const result = await response.json();

//   if (!response.ok) {
//     throw new Error(result.message || "Something went wrong.");
//   }

//   return result;
// }

// export async function getAdminProfile() {
//   return request<{ success: boolean; data: AdminProfile }>("GET");
// }

// export async function updateAdminProfile(data: AdminProfile) {
//   return request<{ success: boolean; message: string }>("PATCH", data);
// }


const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface AdminProfile {
  id?: string;
  name: string;
  email: string;
  image: string;
  phone: string;
  address: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

async function handleResponse<T>(
  response: Response
): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Something went wrong."
    );
  }

  return result;
}

export async function getAdminProfile(
  adminId: string
): Promise<ApiResponse<AdminProfile>> {
  if (!adminId) {
    throw new Error("Admin ID is missing.");
  }

  const response = await fetch(
    `${API_URL}/api/admin/profile/${adminId}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  return handleResponse<ApiResponse<AdminProfile>>(response);
}

export async function updateAdminProfile(
  adminId: string,
  data: AdminProfile
): Promise<ApiResponse<AdminProfile>> {
  if (!adminId) {
    throw new Error("Admin ID is missing.");
  }

  const response = await fetch(
    `${API_URL}/api/admin/profile/${adminId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  return handleResponse<ApiResponse<AdminProfile>>(response);
}
