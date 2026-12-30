import Image from "next/image";
import { band } from "../../data/band";

const fields = ["bg-haldi", "bg-mineral", "bg-forest"];

// An article without its own picture gets a musician on a plain field, always the same one for the same article.
function Illustration({ slug, sizes, priority }) {
  const seed = [...slug].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  const { id } = band[(seed + 1) % band.length];
  return (
    <div className={`absolute inset-0 px-[8%] pt-[8%] ${fields[seed % fields.length]}`}>
      <div className="relative size-full">
        <Image src={`/images/band/${id}.webp`} alt="" fill sizes={sizes} priority={priority} className="object-contain object-bottom" />
      </div>
    </div>
  );
}

// Local and Cloudinary covers are optimised; any other host set in admin still loads.
export default function ArticleCover({ article, className = "", sizes, priority = false }) {
  const src = article.coverImage;
  const illustrated = !src || src.startsWith("/images/hero_");
  const optimised = src?.startsWith("/") || src?.startsWith("https://res.cloudinary.com/");
  return (
    <div className={`zoom relative ${className}`}>
      {illustrated ? (
        <Illustration slug={article.slug} sizes={sizes} priority={priority} />
      ) : (
        <Image src={src} alt="" fill sizes={sizes} priority={priority} unoptimized={!optimised} className="object-cover object-[50%_35%]" />
      )}
    </div>
  );
}
