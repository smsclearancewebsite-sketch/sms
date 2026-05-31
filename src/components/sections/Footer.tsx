import { Phone, MessageCircle, Mail, User, MapPin, ChevronLeft } from 'lucide-react';
import { quickLinks, contactInfo } from '../../data/content';

export function Footer() {
  return (
    <footer className="bg-[#111] border-t border-[rgba(201,168,76,0.12)] px-[5%] pt-16 pb-8">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-10 mb-10">
        {/* Brand */}
        <div>
          <Logo />
          <p className="text-gray-400 text-sm leading-relaxed mt-4">
            شريككم الموثوق في التخليص الجمركي لناقلات السيارات في جمارك أبوظبي. التقييم الماسي.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-[#C9A84C] font-bold mb-4 text-sm">روابط سريعة</h3>
          <ul className="list-none p-0 flex flex-col gap-2.5">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  className="text-gray-400 no-underline text-sm flex items-center gap-2 transition-colors hover:text-[#C9A84C]"
                >
                  <ChevronLeft className="w-2.5 h-2.5" /> {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-[#C9A84C] font-bold mb-4 text-sm">تواصل معنا</h3>
          <div className="flex flex-col gap-3">
            <ContactLink
              href={`tel:${contactInfo.phones[0]}`}
              icon={<Phone className="w-4 h-4" />}
              text={contactInfo.phones[0]}
            />
            <ContactLink
              href={contactInfo.whatsapp}
              icon={<MessageCircle className="w-4 h-4 text-[#25D366]" />}
              text={contactInfo.phones[0]}
              external
            />
            <ContactLink
              href={`mailto:${contactInfo.email}`}
              icon={<Mail className="w-4 h-4" />}
              text={contactInfo.email}
            />
            <a
              href="/card"
              className="text-[#C9A84C] no-underline text-sm inline-flex items-center gap-2 border border-[rgba(201,168,76,0.35)] rounded-lg px-3.5 py-1.5 w-fit transition-all hover:bg-[rgba(201,168,76,0.06)]"
            >
              <User className="w-3 h-3" /> بطاقة أعمالنا الرقمية
            </a>
            <ContactLink
              href={contactInfo.mapsUrl}
              icon={<MapPin className="w-4 h-4" />}
              text={contactInfo.address}
              external
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[rgba(255,255,255,0.07)] pt-6 flex justify-between items-center flex-wrap gap-3">
        <span className="text-gray-400 text-sm">© 2025 SMS للتخليص الجمركي. جميع الحقوق محفوظة.</span>
        <SocialActions />
      </div>
    </footer>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex flex-col items-center">
        <span className="text-xs animate-diamond-float">💎</span>
        <div className="relative bg-gradient-to-br from-[rgba(201,168,76,0.1)] to-[rgba(201,168,76,0.03)] border-2 border-[rgba(201,168,76,0.7)] rounded-[14px] px-2.5 py-1.5 animate-box-pulse overflow-hidden">
          <span className="text-xs font-black tracking-[2px] bg-gradient-to-br from-[#C9A84C] to-[#a07c30] bg-clip-text text-transparent animate-shimmer-text">
            SMS
          </span>
        </div>
      </div>
      <div>
        <div className="text-base font-extrabold text-[#C9A84C]">SMS</div>
        <div className="text-xs text-gray-400">للتخليص الجمركي</div>
      </div>
    </div>
  );
}

interface ContactLinkProps {
  href: string;
  icon: React.ReactNode;
  text: string;
  external?: boolean;
}

function ContactLink({ href, icon, text, external }: ContactLinkProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="text-gray-400 no-underline text-sm flex items-center gap-2 transition-colors hover:text-[#C9A84C]"
    >
      <span className="text-[#C9A84C]">{icon}</span> {text}
    </a>
  );
}

function SocialActions() {
  return (
    <div className="flex gap-2.5 items-center">
      <button className="flex items-center gap-0 bg-[rgba(201,168,76,0.12)] border border-[rgba(201,168,76,0.35)] rounded-full p-[3px] cursor-pointer transition-all hover:border-[#C9A84C]">
        <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs opacity-45">☀️</span>
        <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs bg-gradient-to-br from-[#C9A84C] to-[#a07c30]">
          🌙
        </span>
      </button>
      <ContactLink href={`tel:${contactInfo.phones[0]}`} icon={<Phone className="w-5 h-5" />} text="" />
      <ContactLink href={contactInfo.whatsapp} icon={<MessageCircle className="w-5 h-5" />} text="" external />
      <ContactLink href={`mailto:${contactInfo.email}`} icon={<Mail className="w-5 h-5" />} text="" />
    </div>
  );
}
