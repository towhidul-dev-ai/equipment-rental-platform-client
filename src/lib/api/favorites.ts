
// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

import { apiFetch } from "./apiFetch";

// export interface FavoriteEquipment {
//   _id: string;
//   ownerId: string;
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   price: number;
//   rentalType: "daily" | "weekly" | "monthly";
//   quantity: number;
//   image: string;
//   condition?: string;
//   brand?: string;
//   model?: string;
// }

// export interface Favorite {
//   _id: string;
//   customerId: string;
//   equipmentId: string;
//   createdAt: string;
//   equipment: FavoriteEquipment;
// }

// // Add favourite
// export async function addFavorite(equipmentId: string) {
//   const response = await fetch(`${API_URL}/api/favorites`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     credentials: "include",
//     body: JSON.stringify({ equipmentId }),
//   });

//   const result = await response.json();

//   if (!response.ok) {
//     throw new Error(result.message || "Failed to add favourite.");
//   }

//   return result;
// }

// // Get customer's favourites
// export async function getFavorites(): Promise<Favorite[]> {
//   const response = await fetch(`${API_URL}/api/favorites`, {
//     method: "GET",
//     credentials: "include",
//     cache: "no-store",
//   });

//   const result = await response.json();

//   if (!response.ok) {
//     throw new Error(result.message || "Failed to fetch favourites.");
//   }

//   return result.data;
// }

// // Check favourite status
// export async function checkFavorite(equipmentId: string) {
//   const response = await fetch(
//     `${API_URL}/api/favorites/${equipmentId}`,
//     {
//       method: "GET",
//       credentials: "include",
//       cache: "no-store",
//     }
//   );

//   const result = await response.json();

//   if (!response.ok) {
//     throw new Error(result.message || "Failed to check favourite.");
//   }

//   return result.isFavorite as boolean;
// }

// // Remove favourite
// export async function removeFavorite(equipmentId: string) {
//   const response = await fetch(
//     `${API_URL}/api/favorites/${equipmentId}`,
//     {
//       method: "DELETE",
//       credentials: "include",
//     }
//   );

//   const result = await response.json();

//   if (!response.ok) {
//     throw new Error(result.message || "Failed to remove favourite.");
//   }

//   return result;
// }



// import { apiFetch } from "@/lib/apiFetch";

export interface FavoriteEquipment {
  _id: string;
  ownerId: string;
  name: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rentalType: "daily" | "weekly" | "monthly";
  quantity: number;
  image: string;
  condition?: string;
  brand?: string;
  model?: string;
}

export interface Favorite {
  _id: string;
  customerId: string;
  equipmentId: string;
  createdAt: string;
  equipment: FavoriteEquipment;
}

// Add favourite
export async function addFavorite(equipmentId: string) {
  return apiFetch("/api/favorites", {
    method: "POST",
    body: JSON.stringify({ equipmentId }),
  });
}

// Get customer's favourites
export async function getFavorites(): Promise<Favorite[]> {
  const result = await apiFetch("/api/favorites");

  return result.data;
}

// Check favourite status
export async function checkFavorite(
  equipmentId: string
): Promise<boolean> {
  const result = await apiFetch(
    `/api/favorites/${equipmentId}`
  );

  return result.isFavorite;
}

// Remove favourite
export async function removeFavorite(equipmentId: string) {
  return apiFetch(`/api/favorites/${equipmentId}`, {
    method: "DELETE",
  });
}

