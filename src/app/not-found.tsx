"use client";

import Image from "next/image";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0";
import {
  Box,
  Container,
  VStack,
  Heading,
  Text,
  Button,
  HStack,
} from "@chakra-ui/react";
import Navbar from "../components/Navbar";

export default function NotFound() {
  const { user, isLoading } = useUser();

  return (
    <Box minH="100vh" bg="brand.50">
      {/* Only show navbar if user is authenticated */}
      {!isLoading && user && <Navbar />}

      <Container maxW="container.md" py={16}>
        <VStack gap={8} textAlign="center">
          {/* 404 Icon */}
          <Box
            w="120px"
            h="120px"
            borderRadius="full"
            bg="brand.100"
            display="flex"
            alignItems="center"
            justifyContent="center"
            mb={4}
          >
            <Image src="/globe.svg" alt="404 Icon" width={60} height={60} />
          </Box>

          {/* Main Content */}
          <VStack gap={4}>
            <Heading as="h1" size="2xl" color="brand.700">
              404
            </Heading>
            <Heading as="h2" size="lg" color="gray.600">
              Page Not Found
            </Heading>
            <Text fontSize="lg" color="gray.500" maxW="md">
              Oops! The page you&apos;re looking for doesn&apos;t exist. It
              might have been moved, deleted, or you entered the wrong URL.
            </Text>
          </VStack>

          {/* Action Buttons */}
          <VStack gap={4} w="full" maxW="sm">
            {user ? (
              // Authenticated user - show portal navigation
              <>
                <Link href="/home">
                  <Button
                    colorScheme="brand"
                    size="lg"
                    w="full"
                    _hover={{
                      transform: "translateY(-2px)",
                      boxShadow: "lg",
                    }}
                    transition="all 0.2s"
                  >
                    Go to Home
                  </Button>
                </Link>

                <HStack gap={4} w="full">
                  <Link href="/profile" style={{ flex: 1 }}>
                    <Button
                      variant="outline"
                      colorScheme="brand"
                      w="full"
                      _hover={{
                        bg: "brand.50",
                        borderColor: "brand.500",
                      }}
                    >
                      Profile
                    </Button>
                  </Link>
                  <Link href="/about-us" style={{ flex: 1 }}>
                    <Button
                      variant="outline"
                      colorScheme="brand"
                      w="full"
                      _hover={{
                        bg: "brand.50",
                        borderColor: "brand.500",
                      }}
                    >
                      About Us
                    </Button>
                  </Link>
                </HStack>
              </>
            ) : (
              // Unauthenticated user - show login option
              <>
                <Link href="/">
                  <Button
                    colorScheme="brand"
                    size="lg"
                    w="full"
                    _hover={{
                      transform: "translateY(-2px)",
                      boxShadow: "lg",
                    }}
                    transition="all 0.2s"
                  >
                    Go to Login
                  </Button>
                </Link>

                <Link href="/auth/login">
                  <Button
                    variant="outline"
                    colorScheme="brand"
                    w="full"
                    _hover={{
                      bg: "brand.50",
                      borderColor: "brand.500",
                    }}
                  >
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </VStack>

          {/* Help Text */}
          <Box bg="white" p={6} borderRadius="lg" boxShadow="sm" w="full">
            <VStack gap={3}>
              <Text fontWeight="medium" color="brand.700">
                Need Help?
              </Text>
              <Text fontSize="sm" color="gray.600" textAlign="center">
                If you believe this is an error, please contact our support team
                or check the URL you entered.
              </Text>
              <Link href={user ? "/about-us" : "/"}>
                <Button
                  size="sm"
                  variant="ghost"
                  colorScheme="brand"
                  _hover={{
                    bg: "brand.50",
                  }}
                >
                  {user ? "Contact Support" : "Back to Welcome"}
                </Button>
              </Link>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
