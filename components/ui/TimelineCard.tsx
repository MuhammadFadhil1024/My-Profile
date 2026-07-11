import React from 'react';

interface TimelineCardProps {
  title: string;       // Role pekerjaan atau Gelar Pendidikan
  subtitle: string;    // Nama Perusahaan atau Nama Sekolah/Kampus
  period: string;      // Tahun (Misal: 2020 - 2024)
  description: string; // Detail singkat
}

export default function TimelineCard({
  title,
  subtitle,
  period,
  description,
}: TimelineCardProps) {
  return (
    <div className="relative pl-8 sm:pl-10 py-6 group">
      
      {/* Garis Vertikal Timeline di Sebelah Kiri */}
      <div className="absolute left-2 sm:left-3 top-0 bottom-0 w-0.5 bg-gray-200 group-last:bottom-auto group-last:h-8"></div>
      
      {/* Titik Bulat (Dot) Timeline */}
      <div className="absolute left-0 sm:left-1 top-7.5 h-4.5 w-4.5 rounded-full border-4 border-white bg-blue-600 shadow-md group-hover:scale-125 transition-transform duration-300"></div>
      
      {/* Kartu Konten */}
      <div className="bg-gray-50 hover:bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all duration-300">
        
        {/* Header Kartu: Judul & Badge Tahun */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <h3 className="text-xl font-bold text-gray-900">
            {title}
          </h3>
          <span className="inline-block w-fit px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-full">
            {period}
          </span>
        </div>

        {/* Subtitle (Perusahaan / Kampus) */}
        <h4 className="text-base font-medium text-gray-700 mb-3">
          {subtitle}
        </h4>

        {/* Deskripsi */}
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>

      </div>

    </div>
  );
}