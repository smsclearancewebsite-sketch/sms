import { useState } from 'react';
import { User, Globe, ChevronLeft } from 'lucide-react';
import { Button } from '../ui';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#services', text: 'خدماتنا' },
    { href: '#why', text: 'لماذا نحن' },
    { href: '#contact', text: 'تواصل معنا' },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-[1000] bg-[rgba(10,10,10,0.95)] backdrop-blur-xl border-b border-[rgba(201,168,76,0.2)] px-[5%] flex items-center justify-between h-[75px]">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 no-underline">
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex list-none gap-7 items-center m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-white no-underline text-sm font-medium transition-colors hover:text-[#C9A84C]"
              >
                {link.text}
              </a>
            </li>
          ))}
          <li>
            <button className="bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.35)] rounded-lg px-3 py-1.5 cursor-pointer text-sm font-bold text-[#C9A84C] transition-all hover:bg-[rgba(201,168,76,0.2)] flex items-center gap-2">
              <Globe className="w-3 h-3" /> EN
            </button>
          </li>
          <li>
            <ThemeToggle />
          </li>
          <li>
            <Button
              href="/login"
              variant="primary"
              icon={<User className="w-4 h-4" />}
              className="!px-5 !py-2 !text-sm"
            >
              تسجيل الدخول
            </Button>
          </li>
        </ul>

        {/* Mobile Navigation Buttons */}
        <div className="flex md:hidden items-center gap-2.5">
          <button className="bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.35)] rounded-lg px-2.5 py-1.5 cursor-pointer text-xs font-bold text-[#C9A84C]">
            EN
          </button>
          <ThemeToggle mobile />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="bg-transparent border border-[rgba(201,168,76,0.4)] rounded-lg px-2.5 py-2 cursor-pointer flex flex-col gap-1 transition-all hover:border-[#C9A84C]"
            aria-label="فتح القائمة"
          >
            <span
              className={`block w-5 h-0.5 bg-[#C9A84C] rounded transition-all origin-center ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}
            />
            <span
              className={`block w-5 h-0.5 bg-[#C9A84C] rounded transition-all ${mobileMenuOpen ? 'opacity-0 scale-0' : ''}`}
            />
            <span
              className={`block w-5 h-0.5 bg-[#C9A84C] rounded transition-all origin-center ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[75px] right-0 left-0 z-[999] bg-[rgba(10,10,10,0.98)] backdrop-blur-xl border-b border-[rgba(201,168,76,0.2)] p-5 flex flex-col gap-0 animate-slide-down">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-4 text-base font-semibold border-b border-[rgba(201,168,76,0.1)] text-white no-underline flex items-center gap-2 transition-colors hover:text-[#C9A84C]"
            >
              <ChevronLeft className="w-4 h-4 text-[#C9A84C]" /> {link.text}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex flex-col items-center">
        <span className="text-lg animate-diamond-float">💎</span>
        <div className="relative bg-gradient-to-br from-[rgba(201,168,76,0.1)] to-[rgba(201,168,76,0.03)] border-2 border-[rgba(201,168,76,0.7)] rounded-[14px] px-3 py-2 animate-box-pulse overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.15)] to-transparent bg-[length:200%_100%] animate-shimmer-bg" />
          <span className="text-sm font-black tracking-[3px] bg-gradient-to-br from-[#C9A84C] via-[#e2c46e] to-[#a07c30] bg-[length:300%_auto] bg-clip-text text-transparent animate-shimmer-text relative z-10">
            SMS
          </span>
        </div>
      </div>
      <div>
        <div className="text-lg font-extrabold text-[#C9A84C] leading-[1.2]">SMS</div>
        <div className="text-xs text-gray-400">للتخليص الجمركي</div>
      </div>
    </div>
  );
}

function ThemeToggle({ mobile = false }: { mobile?: boolean }) {
  const size = mobile ? 'w-[30px] h-[30px] text-sm' : 'w-[34px] h-[34px] text-base';
  return (
    <button className="flex items-center gap-0 bg-[rgba(201,168,76,0.12)] border border-[rgba(201,168,76,0.35)] rounded-full p-[3px] cursor-pointer transition-all hover:border-[#C9A84C] hover:bg-[rgba(201,168,76,0.18)]">
      <span className={`${size} rounded-full flex items-center justify-center opacity-45`}>☀️</span>
      <span className={`${size} rounded-full flex items-center justify-center bg-gradient-to-br from-[#C9A84C] to-[#a07c30] shadow-[0_2px_10px_rgba(201,168,76,0.5)]`}>
        🌙
      </span>
    </button>
  );
}
