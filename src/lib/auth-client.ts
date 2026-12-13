
import { createAuthClient } from "better-auth/react";
import type { auth } from "./auth";

import {
  inferAdditionalFields,
  jwtClient,
} from "better-auth/client/plugins";

// const API_URL = (
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
// ).replace(/\/+$/, "");

export const authClient = createAuthClient({
  // baseURL: API_URL,

  fetchOptions: {
    credentials: "include",
  },

  plugins: [
    inferAdditionalFields<typeof auth>(),
    jwtClient(),
  ],
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
} = authClient;


// import { createAuthClient } from "better-auth/react";
// import type { auth } from "./auth";

// import {
//   inferAdditionalFields,
//   jwtClient,
// } from "better-auth/client/plugins";

// // const API_URL = (
// //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
// // )
// //   .trim()
// //   .replace(/\/+$/, "");

// export const authClient = createAuthClient({
//   // baseURL: API_URL,

//   fetchOptions: {
//     credentials: "include",
//   },

//   plugins: [
//     inferAdditionalFields<typeof auth>(),
//     jwtClient(),
//   ],
// });

// export const {
//   signIn,
//   signUp,
//   signOut,
//   useSession,
// } = authClient;
