import react from "react";
import Link from "next/link";
import SocialIcon from "@/components/ui/SocialIcon";
import Button from "@/components/ui/Button";
import profileData from "@/data/profile.json";
import Image from "next/image";

export default function Aboutme() {
  return (
    <div className="py-10 md:py-20 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="relative block overflow-hidden rounded-3xl aspect-[3/2] sm:aspect-[3/2] transition-all duration-300">
          <Image
            src={profileData.personal.profileImagePath}
            alt="Profile Picture"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            fill
          />
        </div>
        <div className="text-left">
          <h1 className="text-4xl md:text-5xl font-medium text-gray-900">
            About Me
          </h1>
          <p className="mt-2 md:mt-4 text-base md:text-lg text-gray-700 mb-4 md:mb-8">
            {profileData.personal.description}
          </p>
          <div className="flex justify-between items-center mb-4">
            <Button
              href={profileData.personal.cvUrl}
              isDownload={true}
              className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition duration-300"
            >
              Download CV
            </Button>
            <div className="flex gap-4">
              <a
                href="https://github.com/MuhammadFadhil1024"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name="github" className="text-3xl text-black" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-fadhil-nurhuda/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* <SocialIcon name="linkedin" className="text-3xl text-black" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              > */}
                <SocialIcon name="instagram" className="text-3xl text-black" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
