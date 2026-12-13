
// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { jwt } from "better-auth/plugins";

// const client = new MongoClient(process.env.DB_URL!);
// const db = client.db("rental-platform");

// export const auth = betterAuth({
//   baseURL:
//     process.env.BETTER_AUTH_URL || "http://localhost:3000",

//   secret: process.env.BETTER_AUTH_SECRET!,

//   trustedOrigins: [
//     "http://localhost:3000",
//   ],

//   database: mongodbAdapter(db, {
//     client,
//   }),

//   user: {
//     additionalFields: {
//       role: {
//         type: ["customer", "owner", "admin"],
//         required: false,
//         defaultValue: "customer",
//         input: false,
//       },
//     },
//   },

//   emailAndPassword: {
//     enabled: true,
//   },

//   socialProviders: {
//     github: {
//       clientId: process.env.GITHUB_CLIENT_ID!,
//       clientSecret: process.env.GITHUB_CLIENT_SECRET!,
//     },
//   },

//   plugins: [
//     jwt(),
//   ],

//   session: {
//     cookieCache: {
//       enabled: true,
//       strategy: "jwt",
//       maxAge: 60 * 60 * 24 * 7,
//     },
//   },
// });



import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.DB_URL!);
const db = client.db("rental-platform");

const baseURL = (
  process.env.BETTER_AUTH_URL ||
  "http://localhost:3000"
).trim().replace(/\/+$/, "");

const trustedOrigins = [
  "http://localhost:3000",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),
];

const socialProviders: Record<
  string,
  { clientId: string; clientSecret: string; redirectURI?: string; }
> = {};

if (
  process.env.GOOGLE_CLIENT_ID &&
  process.env.GOOGLE_CLIENT_SECRET
) {
  socialProviders.google = {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  };
}

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET!,

  trustedOrigins: [...new Set(trustedOrigins)],

  database: mongodbAdapter(db, { client }),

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

  socialProviders,

  plugins: [jwt()],

  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 7,
    },
  },
});
