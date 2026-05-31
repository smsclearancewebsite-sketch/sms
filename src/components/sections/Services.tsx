import { useRef } from 'react';
import { SectionTitle, Card, IconBox } from '../ui';
import { services } from '../../data/content';

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="services" ref={sectionRef} className="py-20 px-[5%] bg-[#111] relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(201,168,76,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(201,168,76,0.05)_1px,transparent_1px)] bg-[length:60px_60px] animate-grid-drift opacity-55 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
        <Orbs />
      </div>

      <SectionTitle
        label="خدماتنا المتميزة"
        title="نقدم"
        highlight="أفضل الخدمات"
        subtitle="مجموعة شاملة من خدمات التخليص الجمركي المتميزة لتلبية جميع احتياجاتكم"
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 relative z-10">
        {services.map((service, idx) => (
          <Card key={idx} className="p-9 border border-[rgba(201,168,76,0.12)] group hover:border-[rgba(201,168,76,0.35)]">
            <IconBox icon={<service.icon className="w-6 h-6" />} className="mb-5 group-hover:shadow-[0_0_24px_2px_rgba(201,168,76,0.18)] transition-shadow" />
            <h3 className="text-lg font-bold text-white mb-3 relative inline-block pb-2">
              {service.title}
              <div className="absolute left-0 right-0 bottom-0 h-[2px] service-underline" />
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Orbs() {
  return (
    <>
      <div className="absolute rounded-full blur-[60px] opacity-20 w-[340px] h-[340px] -top-20 -right-25 bg-[radial-gradient(circle,#C9A84C,transparent_70%)] animate-orbit-1" />
      <div className="absolute rounded-full blur-[60px] opacity-20 w-[280px] h-[280px] -bottom-15 -left-20 bg-[radial-gradient(circle,#a07c30,transparent_70%)] animate-orbit-2" />
      <div className="absolute rounded-full blur-[60px] opacity-20 w-[240px] h-[240px] top-[40%] left-[45%] bg-[radial-gradient(circle,#C9A84C,transparent_70%)] animate-orbit-3" />
    </>
  );
}
