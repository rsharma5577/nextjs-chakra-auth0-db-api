export const APP_ROUTES = {
  HOME: "/home",
  PROFILE: "/profile",
  ABOUT_US: "/about-us",
};

export const AUTH_ROUTES = {
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",
  SIGNUP: "/auth/signup",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  VERIFY_EMAIL: "/auth/verify-email",
};

export const ROOT_PATH = "/";
export const RETURN_TO_PARAM = "returnTo";

export const PROTECTED_ROUTES = [APP_ROUTES.HOME, APP_ROUTES.PROFILE];
