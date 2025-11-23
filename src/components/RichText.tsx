// src/components/RichText.tsx
import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer';
import { getStrapiURL } from '../lib/strapi';

interface RichTextProps {
  content: BlocksContent;
}

export function RichText({ content }: RichTextProps) {
  return (
    <article className="prose max-w-none">
      <BlocksRenderer
        content={content}
        blocks={{
          image: ({ image, children }) => {
            if (!image?.url) return null;
            const src = getStrapiURL(image.url);
            return (
              <figure>
                {/* eslint-disable-next-line jsx-a11y/alt-text */}
                <img src={src} alt={image.alternativeText ?? ''} />
                {children}
              </figure>
            );
          },
        }}
      />
    </article>
  );
}
