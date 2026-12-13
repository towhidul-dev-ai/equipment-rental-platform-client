
// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// export interface FeaturedEquipment {
//   _id: string;
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   rentalPrice: number;
//   rentalType: string;
//   availableQuantity: number;
//   condition: string;
//   brand?: string;
//   model?: string;
//   image: string;
//   status: string;
//   createdAt?: string;
// }

// interface FeaturedEquipmentResponse {
//   success: boolean;
//   count: number;
//   data: FeaturedEquipment[];
//   message?: string;
// }

// export async function getFeaturedEquipment(): Promise<FeaturedEquipmentResponse> {
//   const response = await fetch(
//     `${API_URL}/api/featured-equipment`,
//     {
//       method: "GET",
//       cache: "no-store",
//     }
//   );

//   const result = await response.json();

//   if (!response.ok || !result.success) {
//     throw new Error(
//       result.message || "Failed to load featured equipment."
//     );
//   }

//   return result;
// }


// export interface FeaturedEquipment {
//   _id: string;
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   price: number;
//   rentalType: "daily" | "weekly" | "monthly";
//   quantity: number;
//   condition: string;
//   brand?: string;
//   model?: string;
//   image: string;
//   additionalImages?: string[];
//   terms?: string;
//   status: string;
// }


const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface FeaturedEquipment {
  _id: string;
  ownerId?: string;
  name: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rentalType: "daily" | "weekly" | "monthly";
  quantity: number;
  condition: string;
  brand?: string;
  model?: string;
  image?: string;
  additionalImages?: string[];
  terms?: string;
  status: string;
  featured?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface FeaturedEquipmentResponse {
  success: boolean;
  equipment: FeaturedEquipment[];
  message?: string;
}

export async function getFeaturedEquipment(): Promise<
  FeaturedEquipment[]
> {
  const response = await fetch(
    `${API_URL}/api/featured-equipment`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  const result: FeaturedEquipmentResponse =
    await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Failed to load featured equipment."
    );
  }

  if (!Array.isArray(result.equipment)) {
    throw new Error("Invalid featured equipment response.");
  }

  return result.equipment;
}
