import react from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode; // teks uatau icon di dalam tombol
  variant?: "primary" | "outline"; // tipe tombol
  href?: string; // jika tombol adalah link, href untuk tujuan link
  isExternal?: boolean; // jika tombol adalah link eksternal, true jika link eksternal
  onClick?: () => void; // fungsi yang dijalankan saat tombol diklik
  className?: string; // kelas tambahan untuk styling
  isDownload?: boolean; // jika tombol adalah link download, true jika link download
}

export default function Button({
  children,
  variant = "primary",
  href,
  isExternal = false,
  onClick,
  className = "",
  isDownload = false,
}: ButtonProps) {
  // Kumpulan styling dasar Tailwind untuk semua tombol
  const baseStyle =
    "inline-flex items-center justify-center px-4 py-2 font-medium transition-colors duration-200";

  // Styling tambahan berdasarkan tipe tombol
  const variantStyle =
    variant === "outline"
      ? "border border-gray-400 text-gray-900 bg-transparent hover:bg-gray-900 hover:text-white"
      : "border border-transparent text-white bg-gray-900 hover:bg-gray-800"; // Primary default

  // Gabungkan semua styling
  const combinedStyle = `${baseStyle} ${variantStyle} ${className}`;

  
  if (href && isDownload) {
    return (
      <a
        href={href}
        download={true}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedStyle}
      >
        {children}
      </a>
    );
  }

  // untuk button keluar website lain, gunakan tag <a> dengan target="_blank" dan rel="noopener noreferrer"
  if (href && isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedStyle}
      >
        {children}
      </a>
    );
  }

  // untuk button internal, gunakan tag <Link> dari Next.js
  if (href && !isExternal && !isDownload) {
    return (
      <Link href={href} className={combinedStyle}>
        {children}
      </Link>
    );
  }

  // untuk button biasa, gunakan tag <button>
  return (
    <button className={combinedStyle} onClick={onClick}>
      {children}
    </button>
  );
}
