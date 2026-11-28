import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { z } from "zod";

const client = new MongoClient(process.env.DB_URL as string);
const db = client.db("rental-platform");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  user: {
    additionalFields: {
       role: {
        type: ["customer", "owner", "admin"],
        required: false,
        defaultValue: "customer",
        input: true,
        // validator: {
        //      input: z.enum(["customer", "owner"]),
        //   output: z.enum(["customer", "owner", "admin"]),
        // }
       }
    }
  },

   emailAndPassword: { 
    enabled: true, 
  }, 
  socialProviders: { 
    // github: { 
    //   clientId: process.env.GITHUB_CLIENT_ID as string, 
    //   clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
    // }, 
  }, 

 
});
