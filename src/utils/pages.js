const pages = [
  {
    url: "/",
    title: "Comptware | AI-Driven Software Development",
    description:
      "Comptware is an AI-driven software company. We build web, mobile and cloud products fast, and we run cloud, DevOps and network security.",
  },
];
export const getPageByPath = (path) =>
  pages.find(({ url }) => url === path) || pages[0];
