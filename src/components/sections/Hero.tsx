import { Phone, Truck, Gem } from 'lucide-react';
import { Button } from '../ui';
import { stats } from '../../data/content';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-[75px] bg-gradient-to-br from-[#0a0a0a] via-[#111] to-[#0a0a0a]">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(201,168,76,0.08)_0%,transparent_70%)]" />
      <div className="absolute text-[300px] font-black text-[rgba(201,168,76,0.03)] select-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none">
        SMS
      </div>

      {/* Content */}
      <div className="text-center z-[2] px-5 max-w-[900px]">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.3)] text-[#C9A84C] px-5 py-2 rounded-full text-sm font-semibold mb-8 animate-fade-in-down">
          <Gem className="w-4 h-4" /> التقييم الماسي - جمارك أبوظبي
        </div>

        {/* Logo */}
        <HeroLogo />

        {/* Title */}
        <h1 className="text-[clamp(36px,7vw,72px)] font-black leading-[1.2] mb-5 animate-fade-in-up text-white">
          شريككم الموثوق في{' '}
          <span className="bg-gradient-to-r from-[#C9A84C] to-[#e2c46e] bg-clip-text text-transparent">
            التخليص الجمركي
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-[clamp(15px,2.5vw,20px)] text-gray-400 mb-10 leading-relaxed animate-fade-in-up-delay">
          نتميز بالإتقان
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <Button href="#contact" variant="primary" icon={<Phone className="w-5 h-5" />}>
            تواصل معنا الآن
          </Button>
          <Button href="#services" variant="outline" icon={<Truck className="w-5 h-5" />}>
            خدماتنا
          </Button>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-12 mt-16 flex-wrap">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`text-center ${idx === 0 ? 'animate-stat-reveal' : idx === 1 ? 'animate-stat-reveal-delay-1' : 'animate-stat-reveal-delay-2'}`}
            >
              <div
                className={`text-4xl ${stat.isEmoji ? 'animate-soft-pulse' : 'font-black bg-gradient-to-r from-[#C9A84C] via-[#f5d98a] to-[#C9A84C] bg-[length:200%_auto] bg-clip-text text-transparent animate-gold-shimmer'}`}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 mt-1.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroLogo() {
  return (
    <div className="flex justify-center mb-7 animate-fade-in-down-delay">
      <div className="relative flex flex-col items-center">
        <span className="text-2xl animate-diamond-float">💎</span>
        <div className="relative bg-gradient-to-br from-[rgba(201,168,76,0.1)] to-[rgba(201,168,76,0.03)] border-2 border-[rgba(201,168,76,0.7)] rounded-[14px] px-6 py-2.5 animate-box-pulse overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.15)] to-transparent bg-[length:200%_100%] animate-shimmer-bg" />
          <span className="text-base font-black tracking-[4px] bg-gradient-to-br from-[#C9A84C] via-[#e2c46e] to-[#a07c30] bg-[length:300%_auto] bg-clip-text text-transparent animate-shimmer-text">
            S &nbsp; M &nbsp; S
          </span>
        </div>
      </div>
    </div>
  );
}
