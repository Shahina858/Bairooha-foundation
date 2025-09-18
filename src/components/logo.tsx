
import Link from 'next/link';
import Image from 'next/image';

export function Logo({ className, href }: { className?: string, href?: string }) {
  return (
    <Link
      href={href || "/"}
      className={`flex items-center gap-2 text-xl font-bold text-primary ${className}`}
    >
      Bairuha Foundation
    </Link>
  );
}
