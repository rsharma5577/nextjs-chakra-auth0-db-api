import { Box, Heading, Container, VStack, Text } from "@chakra-ui/react";
import Navbar from "../../components/Navbar";

export default function Home() {
  return (
    <Box minH="100vh" bg="brand.50">
      <Navbar activePage="home" />

      <Box as="main" flex={1}>
        <Container maxW="container.xl" py={20}>
          <VStack gap={6} textAlign="center">
            <Heading as="h1" size="2xl" color="brand.700" fontWeight="bold">
              Welcome to Portal
            </Heading>
            <Text fontSize="xl" color="gray.600" maxW="2xl" lineHeight="tall">
              Your gateway to seamless digital experiences
            </Text>
          </VStack>
        </Container>
      </Box>
    </Box>
  );
}
