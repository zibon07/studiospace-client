import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import HowItWorks from "@/components/home/HowItWorks";
import HostGuarantee from "@/components/home/HostGuarantee";
import About from "@/components/home/About";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      {/* Featured Studios goes here once the API is ready */}
      <HowItWorks />
      <HostGuarantee />
      <About />
    </>
  );
}