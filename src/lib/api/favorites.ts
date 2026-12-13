
import { apiFetch } from "./apiFetch";

// ==========================================
// TYPES
// ==========================================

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
  status?: string;
}

export interface Favorite {
  _id: string;
  customerId: string;
  equipmentId: string;
  createdAt: string;
  equipment: FavoriteEquipment;
}

interface FavoritesResponse {
  success: boolean;
  count?: number;
  data: Favorite[];
  message?: string;
}

interface FavoriteStatusResponse {
  success: boolean;
  isFavorite: boolean;
  message?: string;
}

interface FavoriteActionResponse {
  success: boolean;
  message?: string;
  deletedCount?: number;
}

// ==========================================
// ADD FAVORITE
// ==========================================

export async function addFavorite(
  equipmentId: string,
  _customerId?: string
): Promise<FavoriteActionResponse> {
  if (!equipmentId) {
    throw new Error("Equipment ID is required.");
  }

  const result = await apiFetch<FavoriteActionResponse>(
    "/api/favorites",
    {
      method: "POST",
      body: JSON.stringify({
        equipmentId,
      }),
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Unable to add favorite."
    );
  }

  return result;
}

// ==========================================
// GET CUSTOMER FAVORITES
// ==========================================

export async function getFavorites(
  _customerId?: string
): Promise<Favorite[]> {
  const result = await apiFetch<FavoritesResponse>(
    "/api/favorites",
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Unable to load favorites."
    );
  }

  return Array.isArray(result.data)
    ? result.data
    : [];
}

// ==========================================
// CHECK FAVORITE STATUS
// ==========================================

export async function checkFavorite(
  equipmentId: string,
  _customerId?: string
): Promise<boolean> {
  if (!equipmentId) {
    throw new Error("Equipment ID is required.");
  }

  const result = await apiFetch<FavoriteStatusResponse>(
    `/api/favorites/${encodeURIComponent(equipmentId)}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Unable to check favorite status."
    );
  }

  return result.isFavorite === true;
}

// ==========================================
// REMOVE FAVORITE
// ==========================================

export async function removeFavorite(
  equipmentId: string,
): Promise<FavoriteActionResponse> {
  if (!equipmentId) {
    throw new Error("Equipment ID is required.");
  }

  const result = await apiFetch<FavoriteActionResponse>(
    `/api/favorites/${encodeURIComponent(equipmentId)}`,
    {
      method: "DELETE",
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Unable to remove favorite."
    );
  }

  return result;
}
