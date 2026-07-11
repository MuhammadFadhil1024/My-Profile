import React from 'react';
// Import ikon-ikon teknologi dari react-icons
import { 
  SiNextdotjs, 
  SiReact, 
  SiTailwindcss, 
  SiTypescript, 
  SiLaravel, 
  SiPhp, 
  SiGit,
  SiExpress,
  SiMysql
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc'; // Ikon VS Code
import { 
  FaCode, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaBootstrap } from 'react-icons/fa';   // Ikon default (fallback)

import { DiJqueryLogo } from 'react-icons/di'; // Ikon jQuery

interface TechCardProps {
  name: string;
  icon: string;
}

export default function TechCard({ name, icon }: TechCardProps) {
  // Fungsi internal untuk memetakan nama ikon ke komponen React-Icons
  // Sekaligus mengatur warna khas (brand color) saat di-hover!
  const renderIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
        case 'nextjs':
          return <SiNextdotjs className="text-3xl text-gray-800 group-hover:text-black transition-colors duration-300" />;
      case 'react':
        return <SiReact className="text-3xl text-gray-700 group-hover:text-[#61DAFB] transition-colors duration-300" />;
      case 'tailwind':
        return <SiTailwindcss className="text-3xl text-gray-700 group-hover:text-[#06B6D4] transition-colors duration-300" />;
      case 'typescript':
        return <SiTypescript className="text-3xl text-gray-700 group-hover:text-[#3178C6] transition-colors duration-300" />;
      case 'laravel':
        return <SiLaravel className="text-3xl text-gray-700 group-hover:text-[#FF2D20] transition-colors duration-300" />;
      case 'php':
        return <SiPhp className="text-3xl text-gray-700 group-hover:text-[#777BB4] transition-colors duration-300" />;
      case 'vscode':
        return <VscCode className="text-3xl text-gray-700 group-hover:text-[#007ACC] transition-colors duration-300" />;
      case 'git':
        return <SiGit className="text-3xl text-gray-700 group-hover:text-[#F05032] transition-colors duration-300" />;
      case 'html':
        return <FaHtml5 className="text-3xl text-gray-700 group-hover:text-[#E34F26] transition-colors duration-300" />;
      case 'css':
        return <FaCss3Alt className="text-3xl text-gray-700 group-hover:text-[#1572B6] transition-colors duration-300" />;
      case 'javascript':
        return <FaJs className="text-3xl text-gray-700 group-hover:text-[#F7DF1E] transition-colors duration-300" />;
      case 'nodejs':
        return <FaNodeJs className="text-3xl text-gray-700 group-hover:text-[#339933] transition-colors duration-300" />;
      case 'jquery':
        return <DiJqueryLogo className="text-3xl text-gray-700 group-hover:text-[#0769AD] transition-colors duration-300" />;
      case 'express':
        return <SiExpress className="text-3xl text-gray-700 group-hover:text-[#000000] transition-colors duration-300" />;
      case 'bootstrap':
        return <FaBootstrap className="text-3xl text-gray-700 group-hover:text-[#7952B3] transition-colors duration-300" />;
      case 'mysql':
        return <SiMysql className="text-3xl text-gray-700 group-hover:text-[#4479A1] transition-colors duration-300" />;
      default:
        return <FaCode className="text-3xl text-gray-700 group-hover:text-blue-600 transition-colors duration-300" />;
    }
  };

  return (
    <div className="group flex flex-col items-center justify-center p-6 bg-white border border-gray-200/80 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-gray-300 transition-all duration-300 cursor-default">
      
      {/* Wadah Ikon */}
      <div className="mb-3 p-3 bg-gray-50 rounded-xl group-hover:bg-gray-100/80 transition-colors duration-300">
        {renderIcon(icon)}
      </div>

      {/* Nama Teknologi */}
      <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-950 transition-colors duration-300 text-center">
        {name}
      </span>

    </div>
  );
}