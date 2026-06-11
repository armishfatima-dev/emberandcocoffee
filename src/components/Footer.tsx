import { Coffee, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const CONTACT_ITEMS: { Icon: LucideIcon; text: string; href?: string; isWhatsapp?: boolean }[] = [
  { Icon: MapPin, text: '142 Elm Street, Mapleton, OR 97201' },
  { Icon: Phone, text: '(503) 555-0147', href: 'tel:+15035550147' },
  {
    Icon: MessageCircle,
    text: 'Chat on WhatsApp',
    href: 'https://wa.me/15035550147?text=Hi%20Ember%20%26%20Co.',
    isWhatsapp: true,
  },
  { Icon: Mail, text: 'hello@emberandco.com', href: 'mailto:hello@emberandco.com' },
];

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: '#',
    path: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z',
  },
  {
    label: 'Facebook',
    href: '#',
    path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  },
  {
    label: 'X (Twitter)',
    href: '#',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: 'LinkedIn',
    href: '#',
    path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2zM4 2a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2z',
  },
];

const HOURS = [
  { days: 'Mon–Fri', time: '6:30am – 9pm' },
  { days: 'Sat–Sun', time: '7am – 10pm' },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner">
        <div className="footer__grid">
          {/* Column 1: Brand bio */}
          <div className="footer__brand">
            <div className="footer__brand-logo">
              <Coffee className="footer__brand-icon" size={22} strokeWidth={1.5} />
              <span className="footer__brand-name">Ember &amp; Co.</span>
            </div>
            <p className="footer__brand-desc">
              Artisan coffee house in the heart of Mapleton. Crafting
              exceptional coffee experiences since 2018.
            </p>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h4 className="footer__heading">Quick Links</h4>
            <nav className="footer__links" aria-label="Footer navigation">
              {QUICK_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="footer__link">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact details */}
          <div>
            <h4 className="footer__heading">Contact</h4>
            <div className="footer__contact-list">
              {CONTACT_ITEMS.map((item) => (
                <div key={item.text} className="footer__contact-item">
                  <item.Icon className="footer__contact-icon" size={16} strokeWidth={1.5} />
                  {item.href ? (
                    <a
                      href={item.href}
                      className={`footer__contact-text ${item.isWhatsapp ? 'footer__whatsapp' : ''}`}
                      {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="footer__contact-text">{item.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Social icons + Hours */}
          <div>
            <h4 className="footer__heading">Follow Us</h4>
            <div className="footer__social-list">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer__social-link"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <h4 className="footer__heading">Hours</h4>
              {HOURS.map((h) => (
                <div key={h.days} className="footer__hours-item">
                  <Clock className="footer__contact-icon" size={16} strokeWidth={1.5} />
                  <span className="footer__hours-text">{h.days} {h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__copyright">
            &copy; 2026 Ember &amp; Co. All rights reserved.
          </span>
          <div className="footer__legal">
            <a href="#" className="footer__legal-link">Privacy</a>
            <a href="#" className="footer__legal-link">Terms</a>
            <a href="#" className="footer__legal-link">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
