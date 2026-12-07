import Head from 'next/head';
import { SITE } from '@/lib/site';

export default function Seo({ title, description, path = '/', image = '/og-image.jpg' }) {
  const url = SITE.url + (path === '/' ? '' : path);
  const img = SITE.url + image;
  return (
    <Head>
      <title key="t">{title}</title>
      <meta key="d" name="description" content={description} />
      <link key="c" rel="canonical" href={url} />
      <meta key="ogt" property="og:title" content={title} />
      <meta key="ogd" property="og:description" content={description} />
      <meta key="ogu" property="og:url" content={url} />
      <meta key="ogi" property="og:image" content={img} />
      <meta key="tt" name="twitter:title" content={title} />
      <meta key="td" name="twitter:description" content={description} />
      <meta key="ti" name="twitter:image" content={img} />
    </Head>
  );
}
