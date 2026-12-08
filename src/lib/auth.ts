// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { z } from "zod";
// import { jwt } from "better-auth/plugins";

// const client = new MongoClient(process.env.DB_URL as string);
// const db = client.db("rental-platform");

// export const auth = betterAuth({
//   database: mongodbAdapter(db, {
//     client,
//   }),

//   user: {
//     additionalFields: {
//        role: {
//         type: ["customer", "owner", "admin"],
//         required: false,
//         defaultValue: "customer",
//         input: true,
//         // validator: {
//         //      input: z.enum(["customer", "owner"]),
//         //   output: z.enum(["customer", "owner", "admin"]),
//         // }
//        }
//     }
//   },

//    emailAndPassword: { 
//     enabled: true, 
//   }, 
//   socialProviders: { 
//     // github: { 
//     //   clientId: process.env.GITHUB_CLIENT_ID as string, 
//     //   clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
//     // }, 
//   }, 
//   plugins: [
//     jwt()
//   ],
//   session: {
//     cookieCache: {
//       enabled: true,
//       strategy: "jwt",
//       maxAge: 60 * 60 * 24 * 7, // 7 days
//     }
//   }

 
// });



import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.DB_URL as string);
const db = client.db("rental-platform");

export const auth = betterAuth({
  baseURL:
    process.env.BETTER_AUTH_URL || "http://localhost:5000",

  trustedOrigins: [
    "http://localhost:3000",
  ],

  database: mongodbAdapter(db, {
    client,
  }),

  user: {
    additionalFields: {
      role: {
        type: ["customer", "owner", "admin"],
        required: false,
        defaultValue: "customer",
        input: false,
      },
    },
  },

  emailAndPassword: {
    enabled: true,
  },

  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    }
  },

  plugins: [
    jwt(),
  ],

  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 7,
    },
  },
});
