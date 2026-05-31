import { useState } from 'react';
import { Send } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add form submission logic here
  };

  return (
    <section className="py-16 px-[5%] bg-[#111]">
      <div className="max-w-[600px] mx-auto">
        <div className="text-center mb-9">
          <span className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[3px] block mb-4">
            راسلنا
          </span>
          <h2 className="text-[clamp(24px,3.5vw,38px)] font-extrabold">
            أرسل لنا <span className="text-[#C9A84C]">استفساراتك</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2.5">فريقنا سيرد عليك في أقرب وقت ممكن</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#1a1a1a] border border-[rgba(201,168,76,0.12)] rounded-2xl p-7">
          <div className="grid grid-cols-2 gap-3.5 mb-3.5">
            <InputField
              label="الاسم الكامل"
              placeholder="الاسم الكامل"
              value={formData.name}
              onChange={(value) => setFormData({ ...formData, name: value })}
            />
            <InputField
              label="رقم الهاتف"
              placeholder="رقم الهاتف"
              type="tel"
              value={formData.phone}
              onChange={(value) => setFormData({ ...formData, phone: value })}
            />
          </div>

          <TextAreaField
            label="رسالتك"
            placeholder="اكتب استفساراتك هنا..."
            value={formData.message}
            onChange={(value) => setFormData({ ...formData, message: value })}
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-br from-[#C9A84C] to-[#a07c30] text-[#0a0a0a] border-none rounded-xl py-3.5 font-extrabold cursor-pointer text-sm flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(201,168,76,0.4)] hover:shadow-[0_10px_35px_rgba(201,168,76,0.6)] transition-all"
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            <Send className="w-4 h-4" /> إرسال الرسالة
          </button>
        </form>
      </div>
    </section>
  );
}

interface InputFieldProps {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
}

function InputField({ label, placeholder, type = 'text', value, onChange }: InputFieldProps) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-400 block mb-1.5">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(201,168,76,0.12)] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C9A84C] transition-colors"
        style={{ fontFamily: "'Cairo', sans-serif" }}
      />
    </div>
  );
}

interface TextAreaFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

function TextAreaField({ label, placeholder, value, onChange }: TextAreaFieldProps) {
  return (
    <div className="mb-5">
      <label className="text-sm font-semibold text-gray-400 block mb-1.5">{label}</label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(201,168,76,0.12)] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none resize-y focus:border-[#C9A84C] transition-colors"
        style={{ fontFamily: "'Cairo', sans-serif" }}
      />
    </div>
  );
}
