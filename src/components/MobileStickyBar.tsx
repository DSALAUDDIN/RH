'use client';

import { usePathname } from 'next/navigation';
import { Calendar, MessageCircle, Phone } from 'lucide-react';
import BranchCTA from './branch/BranchCTA';
import './MobileStickyBar.css';

/**
 * Compact mobile sticky action bar (RH-021): Call Now, WhatsApp, Book Appointment.
 * Branch-aware via BranchCTA; hidden on desktop and on /admin or /contact.
 */
export default function MobileStickyBar() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin') || pathname === '/contact') return null;

  return (
    <nav className="mobile-sticky-bar" aria-label="Quick appointment actions">
      <BranchCTA action="call" className="msb-btn msb-call">
        <Phone size={16} />
        <span>Call Now</span>
      </BranchCTA>

      <BranchCTA action="whatsapp" className="msb-btn msb-wa">
        <MessageCircle size={16} />
        <span>WhatsApp</span>
      </BranchCTA>

      <BranchCTA action="book" className="msb-btn msb-book">
        <Calendar size={16} />
        <span>Book</span>
      </BranchCTA>
    </nav>
  );
}
