// import { createAuthClient } from "better-auth/react"
// import type { auth } from "./auth"
// import { inferAdditionalFields } from "better-auth/client/plugins";
// export const authClient = createAuthClient({
//     /** The base URL of the server (optional if you're using the same domain) */
   
//      baseURL:
//     process.env.NEXT_PUBLIC_API_URL ||
//     "http://localhost:5000",

//     // baseURL: process.env.BETTER_AUTH_URL,
//     plugins: [inferAdditionalFields<typeof auth>()],
// })


// export const { signIn, signUp, signOut, useSession } = createAuthClient()



import { createAuthClient } from "better-auth/react";
import type { auth } from "./auth";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000",

  fetchOptions: {
    credentials: "include",
  },

  plugins: [inferAdditionalFields<typeof auth>(), jwtClient()],
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
} = authClient;
