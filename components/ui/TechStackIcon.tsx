import react from "react";
import { FaLaravel, FaPhp, FaBootstrap,  FaGlobe } from "react-icons/fa";
import { DiMysql } from "react-icons/di";
import { SiJavascript, SiTailwindcss, SiNodedotjs, SiExpress } from "react-icons/si";

interface TechStackIconProps {
    name: string;
    className?: string;
}

export default function TechStackIcon({ name, className = "text-2xl" }: TechStackIconProps) {
    const iconName = name.toLowerCase();
    switch (iconName) {
        case "laravel":
            return <FaLaravel className={className} />;
        case "php":
            return <FaPhp className={className} />;
        case "bootstrap":
            return <FaBootstrap className={className} />;
        default:
            return <FaGlobe className={className} />;
    }
}