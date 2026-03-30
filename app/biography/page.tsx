import { getPageBySlug, richTextToHtml, assetUrl, assetImageDimensions } from '@/lib/contentful';
import { Asset } from 'contentful';
import Image from 'next/image';
import styles from './biography.module.css';

export default async function BiographyPage() {
  const page = await getPageBySlug('biography');
  if (!page) return <p>Page not found.</p>;

  const { title, content, content2, images } = page.fields;

  return (
    <div>
      {title && <h1>{title as string}</h1>}

      <div className={styles.layout}>
        <div>
          {content && (
            <div dangerouslySetInnerHTML={{ __html: richTextToHtml(content) }} />
          )}
          {content2 && (
            <div dangerouslySetInnerHTML={{ __html: richTextToHtml(content2) }} />
          )}
        </div>

        {images && (images as Asset[]).length > 0 && (
          <div className={styles.imageColumn}>
            {(images as Asset[]).map((img) => {
              const dims = assetImageDimensions(img);
              return dims ? (
                <Image
                  key={img.sys.id}
                  src={assetUrl(img)}
                  alt={(img.fields.title as string) ?? ''}
                  width={dims.width}
                  height={dims.height}
                />
              ) : null;
            })}
          </div>
        )}
      </div>
    </div>
  );
}
