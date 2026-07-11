import react from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaGlobe } from "react-icons/fa";

interface SocialIconProps {
    name: string;
    className?: string;
}

export default function SocialIcon({ name, className = "text-2xl" }: SocialIconProps) {
    const iconName = name.toLowerCase();
    switch (iconName) {
        case "github":
            return <FaGithub className={className} />;
        case "linkedin":
            return <FaLinkedin className={className} />;
        case "instagram":
            return <FaInstagram className={className} />;
        default:
            return <FaGlobe className={className} />;
    }
}