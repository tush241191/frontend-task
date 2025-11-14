"use client";

import { useRouter } from "next/navigation";

interface BackButtonProps {
  href: string;
}

const BackButton = ({ href }: BackButtonProps) => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(href)}
      className="z-20 text-white"
      aria-label="Go back"
    >
      <svg width="26" height="26" fill="none" className="text-white">
        <path stroke="currentColor" strokeWidth="2" d="M15 6l-6 6 6 6" />
      </svg>
    </button>
  );
};

export default BackButton;
