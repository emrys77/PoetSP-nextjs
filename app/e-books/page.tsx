import { getEBooks, assetUrl, assetImageDimensions, assetFileSize } from '@/lib/contentful';
import { Asset } from 'contentful';
import Image from 'next/image';
import styles from './ebooks.module.css';

export default async function EBooksPage() {
  const ebooks = await getEBooks();

  return (
    <div>
      <h1>E-books</h1>
      <ul className={styles.list}>
        {ebooks.map((book) => {
          const { title, synopsis, publicationDate, cover, media } = book.fields;
          const dims = cover ? assetImageDimensions(cover as Asset) : null;
          return (
            <li key={book.sys.id} className={styles.book}>
              {cover && dims && (
                <div className={styles.cover}>
                  <Image
                    src={assetUrl(cover as Asset)}
                    alt={(cover as Asset).fields.title as string ?? ''}
                    width={dims.width}
                    height={dims.height}
                  />
                </div>
              )}
              <div className={styles.details}>
                {title && <h2>{title as string}</h2>}
                {publicationDate && <p>{publicationDate as string}</p>}
                {synopsis && <p>{synopsis as string}</p>}
                {media && (() => {
                  const pdfAsset = media as Asset;
                  const size = assetFileSize(pdfAsset);
                  return (
                    <p>
                      <a href={assetUrl(pdfAsset)} target="_blank" rel="noopener noreferrer" className={styles.downloadLink}>
                        <span style={{ fontStyle: 'normal' }}>Download</span> {title as string}
                      </a>
                      {size && <span> [pdf {size}]</span>}
                    </p>
                  );
                })()}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
