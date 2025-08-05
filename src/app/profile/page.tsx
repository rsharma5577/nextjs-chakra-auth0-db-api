import Image from "next/image";
import {
  Box,
  Flex,
  Text,
  Heading,
  Container,
  VStack,
  Grid,
  GridItem,
} from "@chakra-ui/react";
import Navbar from "../../components/Navbar";

export default function Profile() {
  return (
    <Box minH="100vh" bg="brand.50">
      <Navbar activePage="profile" />

      <Box as="main" flex={1}>
        <Container maxW="container.lg" py={8}>
          <Box bg="white" borderRadius="lg" boxShadow="sm" p={8}>
            {/* Profile Header */}
            <Flex gap={6} mb={8} align="center">
              <Box
                w="80px"
                h="80px"
                borderRadius="full"
                bg="brand.100"
                display="flex"
                alignItems="center"
                justifyContent="center"
                overflow="hidden"
              >
                <Image
                  src="/globe.svg"
                  alt="User Avatar"
                  width={60}
                  height={60}
                />
              </Box>
              <VStack align="start" gap={1}>
                <Heading as="h1" size="lg" color="brand.700">
                  John Doe
                </Heading>
                <Text fontSize="lg" color="gray.600" fontWeight="medium">
                  Senior Developer
                </Text>
                <Text color="brand.500">john.doe@example.com</Text>
              </VStack>
            </Flex>

            <Box borderBottom="1px" borderColor="brand.200" mb={8} />

            {/* Profile Details */}
            <VStack gap={8} align="stretch">
              {/* Personal Information */}
              <Box>
                <Heading as="h2" size="md" mb={4} color="brand.700">
                  Personal Information
                </Heading>
                <Grid templateColumns="repeat(2, 1fr)" gap={6}>
                  <GridItem>
                    <VStack align="start" gap={1}>
                      <Text fontSize="sm" color="gray.500" fontWeight="medium">
                        Full Name
                      </Text>
                      <Text color="brand.700">John Michael Doe</Text>
                    </VStack>
                  </GridItem>
                  <GridItem>
                    <VStack align="start" gap={1}>
                      <Text fontSize="sm" color="gray.500" fontWeight="medium">
                        Date of Birth
                      </Text>
                      <Text color="brand.700">March 15, 1990</Text>
                    </VStack>
                  </GridItem>
                  <GridItem>
                    <VStack align="start" gap={1}>
                      <Text fontSize="sm" color="gray.500" fontWeight="medium">
                        Location
                      </Text>
                      <Text color="brand.700">San Francisco, CA</Text>
                    </VStack>
                  </GridItem>
                  <GridItem>
                    <VStack align="start" gap={1}>
                      <Text fontSize="sm" color="gray.500" fontWeight="medium">
                        Phone
                      </Text>
                      <Text color="brand.700">+1 (555) 123-4567</Text>
                    </VStack>
                  </GridItem>
                </Grid>
              </Box>

              <Box borderBottom="1px" borderColor="brand.200" />

              {/* Work Information */}
              <Box>
                <Heading as="h2" size="md" mb={4} color="brand.700">
                  Work Information
                </Heading>
                <Grid templateColumns="repeat(2, 1fr)" gap={6}>
                  <GridItem>
                    <VStack align="start" gap={1}>
                      <Text fontSize="sm" color="gray.500" fontWeight="medium">
                        Department
                      </Text>
                      <Text color="brand.700">Engineering</Text>
                    </VStack>
                  </GridItem>
                  <GridItem>
                    <VStack align="start" gap={1}>
                      <Text fontSize="sm" color="gray.500" fontWeight="medium">
                        Employee ID
                      </Text>
                      <Text color="brand.700">EMP-2024-001</Text>
                    </VStack>
                  </GridItem>
                  <GridItem>
                    <VStack align="start" gap={1}>
                      <Text fontSize="sm" color="gray.500" fontWeight="medium">
                        Start Date
                      </Text>
                      <Text color="brand.700">January 15, 2022</Text>
                    </VStack>
                  </GridItem>
                  <GridItem>
                    <VStack align="start" gap={1}>
                      <Text fontSize="sm" color="gray.500" fontWeight="medium">
                        Manager
                      </Text>
                      <Text color="brand.700">Jane Smith</Text>
                    </VStack>
                  </GridItem>
                </Grid>
              </Box>
            </VStack>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
