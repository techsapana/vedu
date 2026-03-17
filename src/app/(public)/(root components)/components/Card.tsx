import Image from "next/image";
import Link from "next/link";

interface CardProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  href: string;
}

const Card = ({ imageSrc, title, subtitle, href }: CardProps) => {
  return (
    <div className="relative w-64 h-80 overflow-hidden rounded-xl shadow-lg transition-all duration-300 group hover:-translate-y-1 hover:shadow-2xl">
      <Image
        src={imageSrc}
        alt={title}
        layout="fill"
        objectFit="cover"
        className="transition-transform duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

      <div className="absolute bottom-0 w-full p-4 text-white">
        <h3 className="font-bold text-lg drop-shadow">{title}</h3>
        <p className="text-sm text-white/90">{subtitle}</p>
      </div>

      <div className="absolute inset-0 bg-blue-950/70 text-white flex flex-col justify-center items-center p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-2 border border-white/80 px-4 py-2 text-sm font-semibold rounded-full hover:bg-white hover:text-blue-900 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default Card;
