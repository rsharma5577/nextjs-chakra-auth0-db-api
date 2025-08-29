"use client";
import { useUser } from "@auth0/nextjs-auth0";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Box, Button, Container, VStack } from "@chakra-ui/react";
import { AUTH_ROUTES, RETURN_TO_PARAM } from "@/app/route-constants";
import Loader from "./Loader";

export default function WelcomeScreen() {
  const { isLoading } = useUser();
  const [returnToUrl, setReturnToUrl] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("returnTo");

  useEffect(() => {
    if (returnTo) {
      setReturnToUrl(decodeURIComponent(returnTo));
      // Clear returnTo from URL
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete("returnTo");
      window.history.replaceState({}, "", newUrl.toString());
    }
  }, [returnTo]);

  const handleContinue = () => {
    if (returnToUrl) {
      router.push(`${AUTH_ROUTES.LOGIN}?${RETURN_TO_PARAM}=${returnToUrl}`);
    } else {
      router.push(AUTH_ROUTES.LOGIN);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Box
      minH="100vh"
      bgImage="linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80')"
      bgSize="cover"
      bgPos="center"
      bgRepeat="no-repeat"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Container maxW="container.sm">
        <VStack gap={6}>
          <Box
            bg="white"
            borderRadius="xl"
            boxShadow="2xl"
            p={8}
            backdropFilter="blur(10px)"
            bgGradient="linear(to-br, white, brand.50)"
            border="1px solid"
            borderColor="whiteAlpha.300"
            w="full"
            maxW="md"
          >
            <VStack gap={8} textAlign="center">
              <Box>
                <Box
                  fontSize="4xl"
                  fontWeight="bold"
                  bgGradient="linear(to-r, brand.500, brand.600)"
                  bgClip="text"
                  mb={2}
                >
                  Welcome to Portal
                </Box>
                <Box fontSize="lg" color="gray.600">
                  Your gateway to seamless digital experiences
                </Box>
              </Box>
              <Button
                size="lg"
                colorPalette="brand"
                onClick={handleContinue}
                px={12}
                py={6}
                fontSize="xl"
                fontWeight="bold"
                borderRadius="full"
                _hover={{
                  transform: "translateY(-3px)",
                  boxShadow: "xl",
                }}
                _active={{
                  transform: "translateY(-1px)",
                }}
                transition="all 0.3s ease"
              >
                Continue
              </Button>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
