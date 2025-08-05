// lib/auth0.js

import { Auth0Client } from "@auth0/nextjs-auth0/server";

// Initialize the Auth0 client
export const auth0 = new Auth0Client({
  domain: "login-irs.telna.in",
  clientId: "9WJ4R595Z5U0RqiKEjxe25dBG4huUqoT",
  clientSecret:
    "YX5XdjHqaKtMPn4SRSMGFQwIeOQR9Z3Sl2Gu9nyitGbl-R_WLPObYl_e-A_ap1uw",
  appBaseUrl: "http://localhost:3000",
  secret: "d7e7e76d8f2d4c3b9f5a6c8e4b3a2d1f0e9c8b7a6d5e4f3c2b1a0d9e8f7c6b5",

  authorizationParameters: {
    scope: "openid profile email read:shows",
    audience: "http://eng-irs.telna.in/api/",
  },
});
