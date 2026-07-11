"use client";

import React from "react";
import { useState } from "react";
import Card from "@/components/ui/Card";
import TimelineCard from "@/components/ui/TimelineCard";
import profileData from "@/data/profile.json";

export default function Portofolio() {
  const projectCategories = profileData.projectCategories;
  const allProjects = profileData.projects;
  const experiences = profileData.experiences;
  const educations = profileData.educations;

  const [activeTab, setActiveTab] = useState(projectCategories[0]);

  const filteredProjects = allProjects.filter(
    (project) => project.category === activeTab,
  );

  return (
    <div className="py-10 md:py-20 bg-white" id="projects">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {projectCategories.map((category, index) => {
            const isActive = category === activeTab;

            return (
              <button
                key={index}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-gray-950 text-white shadow-[0_6px_0_0_#3b82f6]" // STYLE AKTIF: Hitam + Akses Shadow Biru bawah
                    : "bg-white text-gray-600 border border-gray-300 hover:border-gray-900 hover:text-gray-900" // STYLE NON-AKTIF: Outline
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* ========================================================= */}
        {/* KONTEN TAB 1: LAST PROJECT (Tampilkan Grid Gambar) */}
        {/* ========================================================= */}
        {activeTab === "Last Project" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 animate-fadeIn">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                title={project.title}
                image={project.image}
                link={project.link}
              />
            ))}
            {filteredProjects.length === 0 && (
              <p className="col-span-2 text-center text-gray-400 py-12">
                Belum ada proyek saat ini.
              </p>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* KONTEN TAB 2: PENGALAMAN KERJA (Tampilkan Timeline Kerja) */}
        {/* ========================================================= */}
        {activeTab === "Work Experience" && (
          <div className="space-y-2 animate-fadeIn max-w-3xl mx-auto">
            {experiences.map((exp, index) => (
              <TimelineCard
                key={index}
                title={exp.role}
                subtitle={exp.company}
                period={exp.period}
                description={exp.description}
              />
            ))}
          </div>
        )}

        {/* ========================================================= */}
        {/* KONTEN TAB 3: RIWAYAT PENDIDIKAN (Tampilkan Timeline Pendidikan) */}
        {/* ========================================================= */}
        {activeTab === "Education" && (
          <div className="space-y-2 animate-fadeIn max-w-3xl mx-auto">
            {educations.map((edu, index) => (
              <TimelineCard
                key={index}
                title={edu.degree}
                subtitle={edu.institution}
                period={edu.period}
                description={edu.description}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
