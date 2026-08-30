import Image from 'next/image';

type Props = {
  src: string;
  alt: string;
};

const AuthorImage = ({ src, alt }: Props) => {
  return (
    <div className="relative shrink-0 w-56 h-56 sm:w-72 sm:h-72 group">

      {/* Main image */}
      <div className="
        relative z-10 w-full h-full
        rounded-2xl overflow-hidden
        ring-1 ring-slate-200 dark:ring-slate-700/50
        shadow-xl shadow-slate-200/60 dark:shadow-slate-900/60
        transition-transform duration-300 ease-out
        group-hover:-translate-x-1 group-hover:-translate-y-1
      ">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 224px, 288px"
          className="object-cover object-top"
          priority
        />
      </div>

      {/* Offset accent border frame */}
      <div
        aria-hidden
        className="
          absolute inset-0 z-0 rounded-2xl
          border-2 border-accent/60
          translate-x-4 translate-y-4
          group-hover:translate-x-2 group-hover:translate-y-2
          transition-transform duration-300 ease-out
        "
      />

      {/* Corner accent dot */}
      <div
        aria-hidden
        className="
          absolute -bottom-1.5 -right-1.5 z-20
          w-4 h-4 rounded-full
          bg-accent/80 ring-4 ring-white dark:ring-slate-950
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
        "
      />
    </div>
  );
};

export default AuthorImage;