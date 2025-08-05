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
  Badge,
} from "@chakra-ui/react";
import Navbar from "../../components/Navbar";

export default function AboutUs() {
  return (
    <Box minH="100vh" bg="brand.50">
      <Navbar activePage="about-us" />

      <Box as="main" flex={1}>
        <Container maxW="container.lg" py={8}>
          {/* Hero Section */}
          <Box textAlign="center" mb={12}>
            <Heading as="h1" size="2xl" color="brand.700" mb={4}>
              About Us
            </Heading>
            <Text fontSize="xl" color="gray.600" maxW="2xl" mx="auto">
              We are a forward-thinking technology company dedicated to creating
              innovative solutions that empower businesses and individuals.
            </Text>
          </Box>

          {/* Mission & Vision */}
          <Grid templateColumns="repeat(2, 1fr)" gap={8} mb={12}>
            <GridItem>
              <Box bg="white" p={8} borderRadius="lg" boxShadow="sm">
                <Heading as="h2" size="lg" color="brand.700" mb={4}>
                  Our Mission
                </Heading>
                <Text color="gray.600" lineHeight="tall">
                  To revolutionize the digital landscape by providing
                  cutting-edge technology solutions that drive growth,
                  efficiency, and innovation for our clients worldwide.
                </Text>
              </Box>
            </GridItem>
            <GridItem>
              <Box bg="white" p={8} borderRadius="lg" boxShadow="sm">
                <Heading as="h2" size="lg" color="brand.700" mb={4}>
                  Our Vision
                </Heading>
                <Text color="gray.600" lineHeight="tall">
                  To be the leading technology partner that transforms ideas
                  into reality, creating a more connected and efficient world
                  through innovative digital solutions.
                </Text>
              </Box>
            </GridItem>
          </Grid>

          {/* Company Stats */}
          <Box bg="white" p={8} borderRadius="lg" boxShadow="sm" mb={12}>
            <Heading
              as="h2"
              size="lg"
              color="brand.700"
              mb={6}
              textAlign="center"
            >
              Our Impact
            </Heading>
            <Grid templateColumns="repeat(4, 1fr)" gap={6}>
              <GridItem textAlign="center">
                <Heading as="h3" size="xl" color="brand.500" mb={2}>
                  500+
                </Heading>
                <Text color="gray.600" fontWeight="medium">
                  Happy Clients
                </Text>
              </GridItem>
              <GridItem textAlign="center">
                <Heading as="h3" size="xl" color="brand.500" mb={2}>
                  50+
                </Heading>
                <Text color="gray.600" fontWeight="medium">
                  Team Members
                </Text>
              </GridItem>
              <GridItem textAlign="center">
                <Heading as="h3" size="xl" color="brand.500" mb={2}>
                  1000+
                </Heading>
                <Text color="gray.600" fontWeight="medium">
                  Projects Completed
                </Text>
              </GridItem>
              <GridItem textAlign="center">
                <Heading as="h3" size="xl" color="brand.500" mb={2}>
                  5+
                </Heading>
                <Text color="gray.600" fontWeight="medium">
                  Years Experience
                </Text>
              </GridItem>
            </Grid>
          </Box>

          {/* Core Values */}
          <Box bg="white" p={8} borderRadius="lg" boxShadow="sm" mb={12}>
            <Heading
              as="h2"
              size="lg"
              color="brand.700"
              mb={6}
              textAlign="center"
            >
              Our Core Values
            </Heading>
            <Grid templateColumns="repeat(3, 1fr)" gap={6}>
              <GridItem>
                <VStack align="center" textAlign="center">
                  <Box
                    w="60px"
                    h="60px"
                    borderRadius="full"
                    bg="brand.100"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mb={4}
                  >
                    <Text fontSize="2xl">💡</Text>
                  </Box>
                  <Heading as="h3" size="md" color="brand.700" mb={2}>
                    Innovation
                  </Heading>
                  <Text color="gray.600" fontSize="sm">
                    We constantly push boundaries and embrace new technologies
                    to deliver cutting-edge solutions.
                  </Text>
                </VStack>
              </GridItem>
              <GridItem>
                <VStack align="center" textAlign="center">
                  <Box
                    w="60px"
                    h="60px"
                    borderRadius="full"
                    bg="brand.100"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mb={4}
                  >
                    <Text fontSize="2xl">🤝</Text>
                  </Box>
                  <Heading as="h3" size="md" color="brand.700" mb={2}>
                    Collaboration
                  </Heading>
                  <Text color="gray.600" fontSize="sm">
                    We believe in the power of teamwork and building strong
                    partnerships with our clients and team members.
                  </Text>
                </VStack>
              </GridItem>
              <GridItem>
                <VStack align="center" textAlign="center">
                  <Box
                    w="60px"
                    h="60px"
                    borderRadius="full"
                    bg="brand.100"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mb={4}
                  >
                    <Text fontSize="2xl">🎯</Text>
                  </Box>
                  <Heading as="h3" size="md" color="brand.700" mb={2}>
                    Excellence
                  </Heading>
                  <Text color="gray.600" fontSize="sm">
                    We strive for excellence in everything we do, from code
                    quality to customer service and project delivery.
                  </Text>
                </VStack>
              </GridItem>
            </Grid>
          </Box>

          {/* Team Section */}
          <Box bg="white" p={8} borderRadius="lg" boxShadow="sm">
            <Heading
              as="h2"
              size="lg"
              color="brand.700"
              mb={6}
              textAlign="center"
            >
              Our Leadership Team
            </Heading>
            <Grid templateColumns="repeat(3, 1fr)" gap={6}>
              <GridItem textAlign="center">
                <Box
                  w="120px"
                  h="120px"
                  borderRadius="full"
                  bg="brand.100"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  mx="auto"
                  mb={4}
                >
                  <Image
                    src="/globe.svg"
                    alt="CEO Avatar"
                    width={60}
                    height={60}
                  />
                </Box>
                <Heading as="h3" size="md" color="brand.700" mb={1}>
                  Sarah Johnson
                </Heading>
                <Badge colorScheme="brand" mb={2}>
                  CEO & Founder
                </Badge>
                <Text color="gray.600" fontSize="sm">
                  Visionary leader with 15+ years of experience in technology
                  and business development.
                </Text>
              </GridItem>
              <GridItem textAlign="center">
                <Box
                  w="120px"
                  h="120px"
                  borderRadius="full"
                  bg="brand.100"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  mx="auto"
                  mb={4}
                >
                  <Image
                    src="/globe.svg"
                    alt="CTO Avatar"
                    width={60}
                    height={60}
                  />
                </Box>
                <Heading as="h3" size="md" color="brand.700" mb={1}>
                  Michael Chen
                </Heading>
                <Badge colorScheme="brand" mb={2}>
                  CTO
                </Badge>
                <Text color="gray.600" fontSize="sm">
                  Technology expert passionate about scalable architecture and
                  emerging technologies.
                </Text>
              </GridItem>
              <GridItem textAlign="center">
                <Box
                  w="120px"
                  h="120px"
                  borderRadius="full"
                  bg="brand.100"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  mx="auto"
                  mb={4}
                >
                  <Image
                    src="/globe.svg"
                    alt="COO Avatar"
                    width={60}
                    height={60}
                  />
                </Box>
                <Heading as="h3" size="md" color="brand.700" mb={1}>
                  Emily Rodriguez
                </Heading>
                <Badge colorScheme="brand" mb={2}>
                  COO
                </Badge>
                <Text color="gray.600" fontSize="sm">
                  Operations specialist focused on delivering exceptional
                  customer experiences and operational excellence.
                </Text>
              </GridItem>
            </Grid>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
