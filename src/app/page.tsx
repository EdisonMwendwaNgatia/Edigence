import React from "react";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { WhyEdigence } from "@/components/home/WhyEdigence";
import { Process } from "@/components/home/Process";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedProjects />
      <WhyEdigence />
    </>
  );
}
