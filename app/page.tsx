import { getPageBySlug, getPoems, richTextToHtml, assetUrl, assetImageDimensions } from '@/lib/contentful';
import { Asset } from 'contentful';
import Image from 'next/image';
import styles from './home.module.css';
import PoemMenuItem from './components/PoemMenuItem';

export default async function HomePage() {
  const [page, poems] = await Promise.all([
    getPageBySlug('home'),
    getPoems(),
  ]);

  if (!page) return <p>Page not found.</p>;

  const { content, content2, images } = page.fields;

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Poet Selwyn Pritchard</h1>

      {content && (
        <div dangerouslySetInnerHTML={{ __html: richTextToHtml(content) }} />
      )}

      <div className={styles.imageSection}>
        <nav className={styles.imageMenu}>
          <h3>Poems</h3>
          <ul>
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
        </nav>

        <div>
          {images && (images as Asset[]).map((img) => {
            const dims = assetImageDimensions(img);
            return dims ? (
              <div key={img.sys.id} className={styles.imageWrap}>
                <Image
                  src={assetUrl(img)}
                  alt={(img.fields.title as string) ?? ''}
                  width={dims.width}
                  height={dims.height}
                />
              </div>
            ) : null;
          })}
        </div>
      </div>

      {content2 && (
        <div dangerouslySetInnerHTML={{ __html: richTextToHtml(content2) }} />
      )}
    </div>
  );
}
