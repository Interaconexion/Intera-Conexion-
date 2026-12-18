interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = "h-9 md:h-10" }: BrandLogoProps) {
  return (
    <span
      className={`relative inline-block overflow-hidden aspect-[1150/279] shrink-0 select-none ${className}`}
    >
      <img
        src="/assets/aistudio/image_643cc1e4.png"
        alt="INTERA Conexión"
        className="absolute max-w-none w-[116.87%] h-[270.97%] left-[-8.35%] top-[-85.30%] pointer-events-none"
        draggable={false}
      />
    </span>
  );
}
