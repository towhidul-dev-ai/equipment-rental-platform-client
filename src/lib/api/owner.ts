
// import { apiFetch } from "./apiFetch";

// // ==========================================
// // TYPES
// // ==========================================

// export type EquipmentStatus = "pending" | "approved" | "rejected";

// export type Equipment = {
//   _id: string;
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   price: number;
//   rentalType: "daily" | "weekly" | "monthly";
//   quantity: number;
//   condition: "new" | "like-new" | "good" | "fair";
//   brand?: string;
//   model?: string;
//   image: string;
//   additionalImages?: string[];
//   terms?: string;
//   ownerId: string;
//   status: EquipmentStatus;
//   createdAt?: string;
//   updatedAt?: string;
// };

// export type EquipmentInput = Omit<
//   Equipment,
//   "_id" | "ownerId" | "status" | "createdAt" | "updatedAt"
// >;

// export type EquipmentUpdateInput = Partial<EquipmentInput>;

// export type EquipmentResponse = {
//   success: boolean;
//   message?: string;
//   count: number;
//   data: Equipment[];
// };

// export type OwnerRental = {
//   _id: string;
//   equipmentId: string;
//   customerId: string;
//   ownerId?: string;
//   startDate: string;
//   endDate: string;
//   quantity: number;
//   totalPrice: number;
//   bookingStatus: "pending" | "approved" | "rejected" | "cancelled";
//   paymentStatus: "pending" | "paid" | "failed" | "refunded";
//   createdAt?: string;

//   customer?: {
//     id?: string;
//     name?: string;
//     email?: string;
//     image?: string;
//   } | null;

//   equipment?: {
//     _id?: string;
//     name?: string;
//     image?: string;
//   } | null;
// };

// export type OwnerProfile = {
//   ownerId: string;
//   name: string;
//   email: string;
//   phone: string;
//   avatarUrl: string;
//   businessName: string;
//   businessDescription: string;
//   businessPhone: string;
//   businessLocation: string;
//   deliveryAddress: {
//     street: string;
//     city: string;
//     district: string;
//     postalCode: string;
//     instructions: string;
//   };
//   createdAt?: string;
//   updatedAt?: string;
// };

// type ApiResponse<T> = {
//   success: boolean;
//   message?: string;
//   count?: number;
//   data?: T;
//   equipment?: T;
// };

// // ==========================================
// // COMMON API REQUEST
// // ==========================================

// async function request<T>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<T> {
//   return apiFetch<T>(endpoint, {
//     ...options,
//     headers: {
//       "Content-Type": "application/json",
//       ...options.headers,
//     },
//   });
// }

// // ==========================================
// // RESPONSE NORMALIZATION
// // ==========================================

// function normalizeEquipmentList(
//   response: EquipmentResponse | {
//     success: boolean;
//     message?: string;
//     count?: number;
//     equipment?: Equipment[];
//   }
// ): EquipmentResponse {
//   const result = response as EquipmentResponse & {
//     equipment?: Equipment[];
//   };

//   const equipment = Array.isArray(result.data)
//     ? result.data
//     : Array.isArray(result.equipment)
//       ? result.equipment
//       : [];

//   return {
//     success: result.success,
//     message: result.message,
//     count: result.count ?? equipment.length,
//     data: equipment,
//   };
// }

// // ==========================================
// // EQUIPMENT APIs
// // ==========================================

// // Add equipment
// // POST /owner/equipment

// export async function addEquipment(
//   data: EquipmentInput
// ): Promise<ApiResponse<Equipment>> {
//   const response = await request<ApiResponse<Equipment>>(
//     "/owner/equipment",
//     {
//       method: "POST",
//       body: JSON.stringify(data),
//     }
//   );

//   if (!response.success) {
//     throw new Error(response.message || "Failed to add equipment.");
//   }

//   return response;
// }

// // Get all equipment belonging to logged-in owner
// // GET /owner/equipment

// export async function getMyEquipment(): Promise<EquipmentResponse> {
//   const response = await request<
//     EquipmentResponse & { equipment?: Equipment[] }
//   >("/owner/equipment", {
//     method: "GET",
//     cache: "no-store",
//   });

//   if (!response.success) {
//     throw new Error(
//       response.message || "Unable to load your equipment."
//     );
//   }

//   return normalizeEquipmentList(response);
// }

// // Get owner equipment details
// // GET /owner/equipment/:id

// export async function getOwnerEquipmentDetails(
//   equipmentId: string
// ): Promise<ApiResponse<Equipment>> {
//   if (!equipmentId) {
//     throw new Error("Equipment ID is required.");
//   }

//   const response = await request<ApiResponse<Equipment>>(
//     `/owner/equipment/${encodeURIComponent(equipmentId)}`,
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

//   if (!response.success) {
//     throw new Error(
//       response.message || "Unable to load equipment details."
//     );
//   }

//   return response;
// }

// // Update equipment
// // PATCH /equipment/:id

// export async function updateEquipment(
//   id: string,
//   data: EquipmentUpdateInput
// ): Promise<ApiResponse<Equipment>> {
//   if (!id) {
//     throw new Error("Equipment ID is required.");
//   }

//   const response = await request<ApiResponse<Equipment>>(
//     `/equipment/${encodeURIComponent(id)}`,
//     {
//       method: "PATCH",
//       body: JSON.stringify(data),
//     }
//   );

//   if (!response.success) {
//     throw new Error(
//       response.message || "Unable to update equipment."
//     );
//   }

//   return response;
// }

// // Delete equipment
// // DELETE /equipment/:id

// export async function deleteEquipment(
//   id: string
// ): Promise<ApiResponse<null>> {
//   if (!id) {
//     throw new Error("Equipment ID is required.");
//   }

//   const response = await request<ApiResponse<null>>(
//     `/equipment/${encodeURIComponent(id)}`,
//     {
//       method: "DELETE",
//     }
//   );

//   if (!response.success) {
//     throw new Error(
//       response.message || "Unable to delete equipment."
//     );
//   }

//   return response;
// }

// // ==========================================
// // RENTAL APIs
// // ==========================================

// // GET /owner/rentals

// export async function getMyRentals(): Promise<
//   ApiResponse<OwnerRental[]>
// > {
//   const response = await request<ApiResponse<OwnerRental[]>>(
//     "/owner/rentals",
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

//   if (!response.success) {
//     throw new Error(
//       response.message || "Unable to load your rentals."
//     );
//   }

//   return response;
// }

// // ==========================================
// // OWNER PROFILE APIs
// // ==========================================

// // GET /owner/profile

// export async function getOwnerProfile(): Promise<
//   ApiResponse<OwnerProfile>
// > {
//   const response = await request<ApiResponse<OwnerProfile>>(
//     "/owner/profile",
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

//   if (!response.success) {
//     throw new Error(
//       response.message || "Unable to load owner profile."
//     );
//   }

//   return response;
// }

// // PUT /owner/profile

// export async function updateOwnerProfile(
//   data: Omit<
//     OwnerProfile,
//     "ownerId" | "createdAt" | "updatedAt"
//   >
// ): Promise<ApiResponse<OwnerProfile>> {
//   const response = await request<ApiResponse<OwnerProfile>>(
//     "/owner/profile",
//     {
//       method: "PUT",
//       body: JSON.stringify(data),
//     }
//   );

//   if (!response.success) {
//     throw new Error(
//       response.message || "Unable to update owner profile."
//     );
//   }

//   return response;
// }



import { apiFetch } from "./apiFetch";

// ==========================================
// EQUIPMENT TYPES
// ==========================================

export type EquipmentStatus = "pending" | "approved" | "rejected";

export type Equipment = {
  _id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rentalType: "daily" | "weekly" | "monthly";
  quantity: number;
  condition: "new" | "like-new" | "good" | "fair";
  brand?: string;
  model?: string;
  image: string;
  additionalImages?: string[];
  terms?: string;
  ownerId: string;
  status: EquipmentStatus;
  createdAt?: string;
  updatedAt?: string;
};

export type EquipmentInput = Omit<
  Equipment,
  "_id" | "ownerId" | "status" | "createdAt" | "updatedAt"
>;

export type EquipmentUpdateInput = Partial<EquipmentInput>;

export type EquipmentResponse = {
  success: boolean;
  message?: string;
  count: number;
  data: Equipment[];
};

// ==========================================
// OWNER RENTAL TYPES
// ==========================================

export type OwnerRental = {
  _id: string;
  id?: string;
  bookingId?: string;

  equipmentId: string;
  customerId: string;
  ownerId?: string;

  startDate: string;
  endDate: string;

  rentalStartDate?: string;
  rentalEndDate?: string;

  bookingDate?: string | null;
  createdAt?: string | null;
  created_at?: string | null;
  updatedAt?: string | null;

  rentalDuration?: number;
  rentalDays?: number;

  quantity?: number;
  requiredQuantity?: number;

  totalAmount?: number | string;
  bookingAmount?: number | string;
  totalPrice?: number | string;
  amount?: number | string;

  currency?: string;

  bookingStatus?: string;
  paymentStatus?: string;
  status?: string;

  customerInfo?: {
    id?: string;
    name?: string;
    email?: string;
    phone?: string;
    image?: string;
    profileImage?: string;
  } | null;

  customer?: {
    id?: string;
    name?: string;
    email?: string;
    phone?: string;
    image?: string;
    profileImage?: string;
  } | null;

  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerImage?: string;

  equipmentInfo?: {
    _id?: string;
    name?: string;
    category?: string;
    image?: string;
  } | null;

  equipment?: {
    _id?: string;
    name?: string;
    category?: string;
    image?: string;
    price?: number;
  } | null;

  equipmentName?: string;
  equipmentCategory?: string;
  equipmentImage?: string;
};

// ==========================================
// OWNER PROFILE TYPE
// ==========================================

export type OwnerProfile = {
  ownerId: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  businessName: string;
  businessDescription: string;
  businessPhone: string;
  businessLocation: string;

  deliveryAddress: {
    street: string;
    city: string;
    district: string;
    postalCode: string;
    instructions: string;
  };

  createdAt?: string;
  updatedAt?: string;
};

// ==========================================
// API RESPONSE TYPES
// ==========================================

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  count?: number;
  data?: T;
  equipment?: T;
  rentals?: T;
};

// ==========================================
// COMMON API REQUEST
// ==========================================

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers);

  if (
    options.body &&
    !(typeof FormData !== "undefined" &&
      options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  return apiFetch<T>(endpoint, {
    ...options,
    headers,
  });
}

// ==========================================
// RESPONSE NORMALIZATION
// ==========================================

function normalizeEquipmentList(
  response: ApiResponse<Equipment[]>
): EquipmentResponse {
  const equipment = Array.isArray(response.data)
    ? response.data
    : Array.isArray(response.equipment)
      ? response.equipment
      : [];

  return {
    success: response.success,
    message: response.message,
    count: response.count ?? equipment.length,
    data: equipment,
  };
}

function normalizeRentalList(
  response: ApiResponse<OwnerRental[]>
): ApiResponse<OwnerRental[]> {
  const rentals = Array.isArray(response.data)
    ? response.data
    : Array.isArray(response.rentals)
      ? response.rentals
      : [];

  return {
    success: response.success,
    message: response.message,
    count: response.count ?? rentals.length,
    data: rentals,
  };
}

// ==========================================
// ADD EQUIPMENT
// POST /owner/equipment
// ==========================================

export async function addEquipment(
  data: EquipmentInput
): Promise<ApiResponse<Equipment>> {
  const response = await request<ApiResponse<Equipment>>(
    "/owner/equipment",
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );

  if (!response.success) {
    throw new Error(
      response.message || "Failed to add equipment."
    );
  }

  return response;
}

// ==========================================
// GET OWNER'S EQUIPMENT
// GET /owner/equipment
// ==========================================

export async function getMyEquipment(): Promise<EquipmentResponse> {
  const response = await request<ApiResponse<Equipment[]>>(
    "/owner/equipment",
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!response.success) {
    throw new Error(
      response.message || "Unable to load your equipment."
    );
  }

  return normalizeEquipmentList(response);
}

// ==========================================
// GET EQUIPMENT DETAILS
// GET /owner/equipment/:id
// ==========================================

export async function getOwnerEquipmentDetails(
  equipmentId: string
): Promise<ApiResponse<Equipment>> {
  if (!equipmentId) {
    throw new Error("Equipment ID is required.");
  }

  const response = await request<ApiResponse<Equipment>>(
    `/owner/equipment/${encodeURIComponent(equipmentId)}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!response.success || !response.data) {
    throw new Error(
      response.message || "Unable to load equipment details."
    );
  }

  return response;
}

// ==========================================
// UPDATE OWNER EQUIPMENT
// PATCH /equipment/:id
// ==========================================

export async function updateEquipment(
  id: string,
  data: EquipmentUpdateInput
): Promise<ApiResponse<Equipment>> {
  if (!id) {
    throw new Error("Equipment ID is required.");
  }

  if (!data || Object.keys(data).length === 0) {
    throw new Error("Please provide equipment information to update.");
  }

  const response = await request<ApiResponse<Equipment>>(
    `/equipment/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify(data),
      cache: "no-store",
    }
  );

  if (!response.success) {
    throw new Error(
      response.message || "Unable to update equipment."
    );
  }

  return response;
}

// ==========================================
// DELETE OWNER EQUIPMENT
// DELETE /equipment/:id
// ==========================================

export async function deleteEquipment(
  id: string
): Promise<ApiResponse<null>> {
  if (!id) {
    throw new Error("Equipment ID is required.");
  }

  const response = await request<ApiResponse<null>>(
    `/equipment/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  );

  if (!response.success) {
    throw new Error(
      response.message || "Unable to delete equipment."
    );
  }

  return response;
}

// ==========================================
// GET OWNER RENTALS
// GET /owner/rentals
// ==========================================

export async function getMyRentals(): Promise<
  ApiResponse<OwnerRental[]>
> {
  const response = await request<ApiResponse<OwnerRental[]>>(
    "/owner/rentals",
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!response || !response.success) {
    throw new Error(
      response?.message || "Unable to load your rentals."
    );
  }

  return normalizeRentalList(response);
}

// ==========================================
// GET OWNER PROFILE
// GET /owner/profile
// ==========================================

export async function getOwnerProfile(): Promise<
  ApiResponse<OwnerProfile>
> {
  const response = await request<ApiResponse<OwnerProfile>>(
    "/owner/profile",
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!response.success) {
    throw new Error(
      response.message || "Unable to load owner profile."
    );
  }

  return response;
}

// ==========================================
// UPDATE OWNER PROFILE
// PUT /owner/profile
// ==========================================

export async function updateOwnerProfile(
  data: Omit<
    OwnerProfile,
    "ownerId" | "createdAt" | "updatedAt"
  >
): Promise<ApiResponse<OwnerProfile>> {
  const response = await request<ApiResponse<OwnerProfile>>(
    "/owner/profile",
    {
      method: "PUT",
      body: JSON.stringify(data),
    }
  );

  if (!response.success) {
    throw new Error(
      response.message || "Unable to update owner profile."
    );
  }

  return response;
}
