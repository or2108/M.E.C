'use client';

import Link from 'next/link';
import { ComponentProps, MouseEvent, ReactNode } from 'react';
import { usePortal } from '@/components/providers/PortalProvider';

type PortalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
} & Omit<ComponentProps<typeof Link>, 'href' | 'onClick' | 'children' | 'className'>;

/**
 * A link that leaves through the iris portal instead of a hard navigation.
 * Modifier clicks, middle clicks and reduced motion fall back to normal links.
 */
export function PortalLink({ href, children, className, ...rest }: PortalLinkProps) {
  const { portalTo } = usePortal();
  const normalizedHref = href.startsWith('/') ? href : `/${href}`;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    portalTo(normalizedHref, { x: event.clientX, y: event.clientY });
  };

  return (
    <Link href={normalizedHref} onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
