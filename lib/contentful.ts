import { createClient, Asset, EntryFieldTypes, EntrySkeletonType } from 'contentful';
import { documentToHtmlString } from '@contentful/rich-text-html-renderer';
import { Document } from '@contentful/rich-text-types';

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

export default client;

// ── Skeleton types ─────────────────────────────────────────────────────────

export type PageSkeleton = EntrySkeletonType & {
  contentTypeId: 'page';
  fields: {
    title: EntryFieldTypes.Symbol;
    content: EntryFieldTypes.RichText;
    content2: EntryFieldTypes.RichText;
    images: EntryFieldTypes.Array<EntryFieldTypes.AssetLink>;
    slug: EntryFieldTypes.Symbol;
  };
};

export type PoemSkeleton = EntrySkeletonType & {
  contentTypeId: 'poem';
  fields: {
    title: EntryFieldTypes.Symbol;
    dedication: EntryFieldTypes.Symbol;
    content: EntryFieldTypes.RichText;
    media: EntryFieldTypes.AssetLink;
    images: EntryFieldTypes.Array<EntryFieldTypes.AssetLink>;
    slug: EntryFieldTypes.Symbol;
  };
};

export type EBookSkeleton = EntrySkeletonType & {
  contentTypeId: 'eBook';
  fields: {
    title: EntryFieldTypes.Symbol;
    synopsis: EntryFieldTypes.Text;
    publicationDate: EntryFieldTypes.Symbol;
    media: EntryFieldTypes.AssetLink;
    cover: EntryFieldTypes.AssetLink;
    slug: EntryFieldTypes.Symbol;
  };
};

// ── Helpers ────────────────────────────────────────────────────────────────

export function assetUrl(asset: Asset): string {
  const url = (asset.fields.file as { url: string }).url;
  return url.startsWith('//') ? `https:${url}` : url;
}

type ImageDimensions = { width: number; height: number } | null;

export function assetImageDimensions(asset: Asset): ImageDimensions {
  const file = asset.fields.file as { details?: { image?: { width: number; height: number } } } | undefined;
  return file?.details?.image ?? null;
}

export function assetFileSize(asset: Asset): string | null {
  const file = asset.fields.file as { details?: { size?: number } } | undefined;
  const bytes = file?.details?.size;
  if (!bytes) return null;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)}kb`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}mb`;
}

export function assetIsAudio(asset: Asset): boolean {
  const file = asset.fields.file as { contentType?: string } | undefined;
  return file?.contentType?.startsWith('audio/') ?? false;
}

export function richTextToHtml(doc: unknown): string {
  return documentToHtmlString(doc as Document);
}

// ── Fetchers ───────────────────────────────────────────────────────────────

export async function getPages() {
  const res = await client.getEntries<PageSkeleton>({
    content_type: 'page',
    include: 2,
  });
  return res.items;
}

export async function getPageBySlug(slug: string) {
  const res = await client.getEntries<PageSkeleton>({
    content_type: 'page',
    'fields.slug': slug,
    include: 2,
    limit: 1,
  });
  return res.items[0] ?? null;
}

export async function getPoems() {
  const res = await client.getEntries<PoemSkeleton>({
    content_type: 'poem',
    include: 2,
  });
  return res.items;
}

export async function getPoemBySlug(slug: string) {
  const res = await client.getEntries<PoemSkeleton>({
    content_type: 'poem',
    'fields.slug': slug,
    include: 2,
    limit: 1,
  });
  return res.items[0] ?? null;
}

export async function getEBooks() {
  const res = await client.getEntries<EBookSkeleton>({
    content_type: 'eBook',
    include: 2,
  });
  return res.items;
}

export async function getEBookBySlug(slug: string) {
  const res = await client.getEntries<EBookSkeleton>({
    content_type: 'eBook',
    'fields.slug': slug,
    include: 2,
    limit: 1,
  });
  return res.items[0] ?? null;
}
