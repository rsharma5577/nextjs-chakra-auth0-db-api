"use client";

import { ChakraProvider } from "@chakra-ui/react";
import { ThemeProvider } from "next-themes";
import Auth0Provider from "../lib/auth/auth-provider";
import { system } from "../theme";

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <ThemeProvider attribute="class" disableTransitionOnChange>
        <Auth0Provider>{props.children}</Auth0Provider>
      </ThemeProvider>
    </ChakraProvider>
  );
}
