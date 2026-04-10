import Link from 'next/link';
import { Asset } from 'contentful';
import { assetIsAudio } from '@/lib/contentful';

type Props = {
  slug: string;
  title: string;
  media?: Asset | null;
  className?: string;
};

export default function PoemMenuItem({ slug, title, media, className }: Props) {
  const hasAudio = media ? assetIsAudio(media) : false;

  return (
    <Link href={`/poems/${slug}`} className={className} style={{ textDecoration: 'none' }}>
      <span style={{
        display: 'inline-block',
        width: '1.1em',
        color: '#cc5500',
        flexShrink: 0,
        textDecoration: 'none',
      }}>
        {hasAudio ? '♪' : ''}
      </span>
      <span className="poem-menu-title">
        {title}
      </span>
    </Link>
  );
}
