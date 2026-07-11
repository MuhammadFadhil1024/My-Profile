import React from 'react';
import TechCard from '@/components/ui/TechCard';
import profileData from '@/data/profile.json';

export default function TechStackSection() {
  const techStack = profileData.techStack;

  return (
    <section className="py-10 md:py-20 bg-gray-50/50 border-t border-gray-100" id="skills">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Tech Stack & Tools
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:text-lg">
            Kumpulan teknologi, framework, dan alat pengembangan yang saya gunakan dalam membangun aplikasi web modern dan responsif.
          </p>
        </div>

        {/* Grid Kartu Tech Stack */}
        {/* 2 kolom (HP) -> 3 kolom (HP besar) -> 4 kolom (Laptop/Desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {techStack.map((tech, index) => (
            <TechCard 
              key={index}
              name={tech.name}
              icon={tech.icon}
            />
          ))}
        </div>

      </div>
    </section>
  );
}