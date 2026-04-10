import { getPoemBySlug, getPoems, richTextToHtml, assetUrl, assetImageDimensions, assetIsAudio } from '@/lib/contentful';
import { Asset } from 'contentful';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './poem.module.css';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const poems = await getPoems();
  return poems.map((poem) => ({ slug: poem.fields.slug as string }));
}

export default async function PoemPage({ params }: Props) {
  const { slug } = await params;
  const poem = await getPoemBySlug(slug);
  if (!poem) notFound();

  const { title, dedication, content, media, images } = poem.fields;

  const audioAsset = media && assetIsAudio(media as Asset) ? (media as Asset) : null;
  const mediaImage = media && !assetIsAudio(media as Asset) ? (media as Asset) : null;

  return (
    <article className={styles.poemWrapper}>
      <div className={styles.titleRow}>
        {title && <h1 className={styles.poemHeader}>{title as string}</h1>}
        <Link href="/poems" className={styles.backLink}><span className={styles.backArrow}>←</span> <span className={styles.backLinkText}>All poems</span></Link>
      </div>
      {dedication && <p><em>{dedication as string}</em></p>}

      {content && (
        <div className={styles.poemContent} dangerouslySetInnerHTML={{ __html: richTextToHtml(content) }} />
      )}

      {audioAsset && (
        <audio controls className={styles.audioPlayer}>
          <source src={assetUrl(audioAsset)} type="audio/mpeg" />
        </audio>
      )}

      {mediaImage && (() => {
        const dims = assetImageDimensions(mediaImage);
        return dims ? (
          <div className={styles.poemImageWrap}>
            <Image
              src={assetUrl(mediaImage)}
              alt={(mediaImage.fields.title as string) ?? ''}
              width={dims.width}
              height={dims.height}
            />
          </div>
        ) : null;
      })()}

      {images && (images as Asset[]).map((img) => {
        const dims = assetImageDimensions(img);
        return dims ? (
          <div key={img.sys.id} className={styles.poemImageWrap}>
            <Image
              src={assetUrl(img)}
              alt={(img.fields.title as string) ?? ''}
              width={dims.width}
              height={dims.height}
            />
          </div>
        ) : null;
      })}
    </article>
  );
}
