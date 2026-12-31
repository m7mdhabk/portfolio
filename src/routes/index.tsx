import { createFileRoute } from "@tanstack/react-router";

import {
  About,
  Approach,
  Contact,
  Experience,
  FeaturedProjects,
  Hero,
  Services,
  Skills,
} from "@/components/site/sections";

const title = "Mohamed Roshdy — Full-Stack Engineer & Cybersecurity Enthusiast";
const description =
  "Portfolio of Mohamed Roshdy, a full-stack engineer who builds web applications with security in mind. Skills, projects, services and contact.";

// No og:image here, so hosting can supply the project's preview image.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Services />
      <Approach />
      <Contact />
    </>
  );
}
