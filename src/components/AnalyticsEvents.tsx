'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackAnalyticsEvent } from '@/lib/analytics';

export default function AnalyticsEvents() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    if (pathname && pathname !== lastPath.current) {
      lastPath.current = pathname;
      trackAnalyticsEvent('site_page_view');
    }
  }, [pathname]);
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const href = target.closest('a[href]')?.getAttribute('href')?.toLowerCase();
      if (href?.startsWith('tel:')) trackAnalyticsEvent('click_to_call');
      else if (href?.startsWith('sms:')) trackAnalyticsEvent('click_to_text');
      else if (href?.startsWith('mailto:')) trackAnalyticsEvent('click_to_email');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
