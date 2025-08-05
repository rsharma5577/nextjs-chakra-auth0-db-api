"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@auth0/nextjs-auth0";
import { Box, Flex, Text, Container, HStack, Button } from "@chakra-ui/react";

interface NavbarProps {
  activePage?: "home" | "profile" | "about-us";
}

export default function Navbar({ activePage }: NavbarProps) {
  const router = useRouter();
  const { user, isLoading } = useUser();

  const handleLogout = () => {
    router.push("/auth/logout");
  };

  // Don't render navbar if user is not authenticated or still loading
  if (isLoading || !user) {
    return null;
  }

  return (
    <Box
      as="nav"
      bg="white"
      boxShadow="sm"
      borderBottom="1px"
      borderColor="brand.200"
    >
      <Container maxW="container.xl" py={4}>
        <Flex justify="space-between" align="center">
          <HStack gap={3}>
            <Image src="/globe.svg" alt="Portal Logo" width={24} height={24} />
            <Text fontSize="xl" fontWeight="bold" color="brand.500">
              Portal
            </Text>
          </HStack>

          <HStack gap={8}>
            <Link href="/home">
              <Text
                color={activePage === "home" ? "brand.500" : "gray.600"}
                fontWeight={activePage === "home" ? "medium" : "normal"}
                _hover={{ color: "brand.500" }}
                transition="color 0.2s"
                cursor="pointer"
              >
                Home
              </Text>
            </Link>
            <Link href="/profile">
              <Text
                color={activePage === "profile" ? "brand.500" : "gray.600"}
                fontWeight={activePage === "profile" ? "medium" : "normal"}
                _hover={{ color: "brand.500" }}
                transition="color 0.2s"
                cursor="pointer"
              >
                Profile
              </Text>
            </Link>
            <Link href="/about-us">
              <Text
                color={activePage === "about-us" ? "brand.500" : "gray.600"}
                fontWeight={activePage === "about-us" ? "medium" : "normal"}
                _hover={{ color: "brand.500" }}
                transition="color 0.2s"
                cursor="pointer"
              >
                About Us
              </Text>
            </Link>
            <Button
              size="sm"
              variant="outline"
              colorScheme="brand"
              onClick={handleLogout}
              _hover={{
                bg: "brand.50",
                borderColor: "brand.500",
              }}
            >
              Logout
            </Button>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}
