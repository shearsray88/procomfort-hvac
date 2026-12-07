import Link from 'next/link';
import { useRouter } from 'next/router';
import { SITE } from '@/lib/site';

export default function MobileBar() {
  const { pathname } = useRouter();
  if (pathname === '/book') return null;
  return (
    <div className="mbar" role="region" aria-label="Quick actions">
      <a href={'tel:' + SITE.tel} className="btn btn-ghost">Call now</a>
      <Link href="/book" className="btn btn-cu">Book a visit</Link>
    </div>
  );
}
