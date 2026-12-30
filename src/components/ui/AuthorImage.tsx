import Image from 'next/image';

type Props = {
  src: string;
  alt: string;
};

const AuthorImage = ({ src, alt }: Props) => {
  return (
    <figure className="ledger-surface p-2 w-full max-w-[240px]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface-recessed">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 240px, 240px"
          className="object-cover object-top"
          priority
        />
      </div>
      <figcaption className="pt-2.5 pb-0.5 px-1 flex items-center justify-between font-mono text-xs text-ink-muted">
        <span className="text-ink-secondary">{alt}</span>
        <span className="tabular-nums">B.Tech CS</span>
      </figcaption>
    </figure>
  );
};

export default AuthorImage;
