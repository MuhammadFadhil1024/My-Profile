"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ProjectItem {
  title: string;
  category: string;
  year: string;
  shortDesc: string;
  techStack: string[];
  responsibilities: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
}

export default function ProjectCardExpandable({ project }: {project:ProjectItem}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    /* 1. Tambahkan "self-start" dan "w-full" pada container paling luar */
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden self-start w-full">
      {/* 2. BAGIAN ATAS (SELALU MUNCUL) 
          Gunakan min-h-[...px] atau flex-col agar tinggi card seragam saat tertutup */}
      <div className="p-6 md:p-8 flex flex-col justify-between min-h-[240px]">
        {/* Konten Atas: Gambar, Tahun, Judul, dan Deskripsi */}
        <div>
          <div className="flex items-start justify-between gap-4 mb-4">
            {/* Thumbnail Gambar Kecil di Kiri */}
            <div className="relative w-28 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0 border border-gray-200">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-200" />
              )}
            </div>

            {/* Tahun di Kanan Atas */}
            <span className="text-xs text-gray-400 font-medium">
              {project.year || "2024"}
            </span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 leading-snug">
            {project.title}
          </h3>
          <p className="mt-2 text-gray-600 text-sm leading-relaxed line-clamp-3">
            {project.shortDesc ||
              "Deskripsi singkat mengenai sistem dan solusi yang dibangun dalam project ini."}
          </p>
        </div>

        {/* Konten Bawah: Tech Stack & Tombol Expand (Selalu terdorong ke paling bawah) */}
        <div className="pt-4 mt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5">
            {(project.techStack || ["Laravel", "MySQL", "Livewire"])
              .slice(0, 4)
              .map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
          </div>

          {/* Tombol Expand */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 focus:outline-none cursor-pointer self-end sm:self-center shrink-0"
          >
            <span>{isExpanded ? "Close Detail" : "Detail"}</span>
            <span
              className={`transform transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
            >
              ▼
            </span>
          </button>
        </div>
      </div>

      {/* ================= BAGIAN EXPAND (MUNCUL JIKA DIKLIK) ================= */}
      {isExpanded && (
        <div className="bg-gray-50/80 border-t border-gray-200/60 p-6 md:p-8 space-y-6">
          {/* Fitur Utama */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2">
              Key Contributions & Responsibilities
            </h4>
            <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
              {(
                project.responsibilities || [
                  "Manajemen data CRUD yang dioptimalkan dengan pemantauan real-time.",
                  "Integrasi sistem autentikasi dan otorisasi berlapis (Role-based Access).",
                ]
              ).map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
          </div>

          {/* Tombol GitHub & Live Demo */}
          <div className="pt-2 flex items-center justify-end gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-gray-900 hover:bg-gray-800 text-white text-xs font-medium rounded-lg"
              >
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg"
              >
                Live Demo &rarr;
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
