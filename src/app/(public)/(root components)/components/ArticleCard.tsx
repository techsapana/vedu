import Image from "next/image";
import Link from "next/link";

interface ArticleCardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  href?: string;
}

const ArticleCard = ({
  title,
  description,
  imageSrc,
  href = "#",
}: ArticleCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden w-full">
      {/* Image */}
      <div className="relative w-full h-48 bg-gray-200">
        {imageSrc ? (
          <Image src={imageSrc} alt={title} fill className="object-cover" />
        ) : (
          <div className="w-full h-full bg-gray-200" />
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>

        {description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-3">
            {description}
          </p>
        )}

        <Link
          href={href}
          className="mt-auto inline-block text-sm font-semibold text-orange-500 hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default ArticleCard;
