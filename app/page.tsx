import Aboutme from "@/components/sections/Aboutme";
import Hero from "@/components/sections/Hero";
import Portofolio from "@/components/sections/Portofolio";
import TechStack from "@/components/sections/TechStack";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <Aboutme />
        <Portofolio />
      </div>
        <TechStack />
    </div>
  );
}
