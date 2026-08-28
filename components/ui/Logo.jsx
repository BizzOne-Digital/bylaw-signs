import Image from "next/image";

export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/logo.png"
        alt="BYLAW SIGNS"
        width={220}
        height={60}
        priority
        className="h-14 w-auto object-contain"
      />
    </span>
  );
}
