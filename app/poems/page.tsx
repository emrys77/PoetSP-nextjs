import { getPageBySlug, getPoems, richTextToHtml, assetUrl, assetImageDimensions } from '@/lib/contentful';
import { Asset } from 'contentful';
import Image from 'next/image';
import PoemMenuItem from '../components/PoemMenuItem';
import styles from './poems.module.css';

export default async function PoemsPage() {
  const [page, poems] = await Promise.all([
    getPageBySlug('poems'),
    getPoems(),
  ]);

  const images = page?.fields.images as Asset[] | undefined;
  const portrait = images?.find((img) => {
    const file = img.fields.file as { details: { image: { width: number; height: number } } };
    return file.details.image.height > file.details.image.width;
  }) ?? null;
  const wideImage = images?.find((img) => img.sys.id !== portrait?.sys.id) ?? null;

  return (
    <div>
      {page?.fields.title && <h1>{page.fields.title as string}</h1>}

      <div className={styles.layout}>
        <div>
          {page?.fields.content && (
            <div dangerouslySetInnerHTML={{ __html: richTextToHtml(page.fields.content) }} />
          )}
        </div>

        {portrait && (() => {
          const dims = assetImageDimensions(portrait);
          return dims ? (
            <div className={styles.portrait}>
              <Image
                src={assetUrl(portrait)}
                alt={(portrait.fields.title as string) ?? ''}
                width={dims.width}
                height={dims.height}
              />
            </div>
          ) : null;
        })()}
      </div>

      <ul className={styles.poemGrid}>
        {poems.map((poem) => (
          <li key={poem.sys.id}>
            <PoemMenuItem
              slug={poem.fields.slug as string}
              title={poem.fields.title as string}
              media={poem.fields.media as Asset ?? null}
            />
          </li>
        ))}
      </ul>

      {wideImage && (() => {
        const dims = assetImageDimensions(wideImage);
        return dims ? (
          <div className={styles.wideImage}>
            <Image
              src={assetUrl(wideImage)}
              alt={(wideImage.fields.title as string) ?? ''}
              width={dims.width}
              height={dims.height}
            />
          </div>
        ) : null;
      })()}
    </div>
  );
}
