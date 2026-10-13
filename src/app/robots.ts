import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://vinaykhapare.vercel.app/sitemap.xml',
    host: 'https://vinaykhapare.vercel.app',
  };
}
