import { Config } from "../types/common";

const mockConfig: Config = {
  landingPageUrl: "/home",
};

export const fetchConfig = async (): Promise<Config> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockConfig);
    }, 1000);
  });
};
