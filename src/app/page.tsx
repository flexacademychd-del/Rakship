import React from "react";
import HeroSection from "@/components/home/HeroSection";
import AboutIntro from "@/components/home/AboutIntro";
import StatsBanner from "@/components/home/StatsBanner";
import ServicesGrid from "@/components/home/ServicesGrid";
import IndustriesTeaser from "@/components/home/IndustriesTeaser";
import EightReasons from "@/components/home/EightReasons";
import FiveStepProcess from "@/components/home/FiveStepProcess";
import CareersTeaser from "@/components/home/CareersTeaser";
import TestimonialsSlider from "@/components/home/TestimonialsSlider";
import InsightsTeaser from "@/components/home/InsightsTeaser";
import OwnerInquiryForm from "@/components/home/OwnerInquiryForm";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutIntro />
      <StatsBanner />
      <ServicesGrid />
      <IndustriesTeaser />
      <EightReasons />
      <FiveStepProcess />
      <CareersTeaser />
      <TestimonialsSlider />
      <InsightsTeaser />
      <OwnerInquiryForm />
    </>
  );
}
