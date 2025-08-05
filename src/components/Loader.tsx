import { Box, Spinner, Flex } from "@chakra-ui/react";

const Loader = () => {
  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      width="100vw"
      height="100vh"
      bg="rgba(255, 255, 255, 0.96)"
      backdropFilter="blur(8px)"
      zIndex={9999}
    >
      <Flex
        width="100%"
        height="100%"
        align="center"
        justify="center"
        animation="fadeIn 0.3s ease-in-out"
      >
        <Spinner borderWidth="4px" color="brand.500" size="xl" />
      </Flex>
    </Box>
  );
};

export default Loader;
