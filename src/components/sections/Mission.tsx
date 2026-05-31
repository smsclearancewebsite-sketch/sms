import { Target, Eye } from 'lucide-react';
import { IconBox } from '../ui';
import { missions } from '../../data/content';

export function Mission() {
  return (
    <section id="mission" className="py-20 px-[5%] bg-[#111]">
      <div className="text-center mb-14">
        <span className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[3px] block mb-4">
          من نحن
        </span>
        <div className="w-[60px] h-[3px] bg-gradient-to-br from-[#C9A84C] to-[#a07c30] rounded-xl mx-auto mb-5" />
        <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold">
          مهمتنا <span className="text-[#C9A84C]">ورؤيتنا</span>
        </h2>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-7 max-w-[1100px] mx-auto">
        <MissionCard
          icon={<Target className="w-7 h-7" />}
          title={missions[0].title}
          description={missions[0].description}
          variant="solid"
        />
        <MissionCard
          icon={<Eye className="w-7 h-7" />}
          title={missions[1].title}
          description={missions[1].description}
          variant="gradient"
        />
      </div>
    </section>
  );
}

interface MissionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  variant: 'solid' | 'gradient';
}

function MissionCard({ icon, title, description, variant }: MissionCardProps) {
  const isGradient = variant === 'gradient';

  return (
    <div
      className={`relative p-10 rounded-[20px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.4)] ${isGradient ? 'bg-gradient-to-br from-[rgba(201,168,76,0.06)] to-[#0a0a0a] border border-[rgba(201,168,76,0.2)]' : 'bg-[#0a0a0a] border border-[rgba(201,168,76,0.12)]'}`}
    >
      <div
        className={`absolute top-0 right-0 left-0 h-1 ${isGradient ? 'bg-gradient-to-br from-[#e2c46e] to-[#C9A84C]' : 'bg-gradient-to-br from-[#C9A84C] to-[#a07c30]'}`}
      />
      <div className="mb-6">
        <IconBox
          icon={icon}
          size="lg"
          variant={isGradient ? 'gradient' : 'solid'}
          className={`rounded-2xl ${isGradient ? 'shadow-[0_8px_25px_rgba(201,168,76,0.3)]' : ''}`}
        />
      </div>
      <h3 className="text-xl font-extrabold text-[#C9A84C] mb-4">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
