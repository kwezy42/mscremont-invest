import { ArrowDown, Phone } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import LiquidGlassButton from '../components/LiquidGlassButton';
import { ParticleWave } from '../components/ParticleWave';

const PHONE_NUMBER = '+7 995 065 8303';
const TELEGRAM_USERNAME = '@alexxx_199';
const TELEGRAM_USERNAME_URL = 'https://t.me/alexxx_199';
const TELEGRAM_URL = 'https://t.me/mscremont';

function TelegramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M21.5 3.5 2.9 10.7c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.7c.2.6.5.8 1 .3l2.6-2.4 4.9 3.6c.9.5 1.5.2 1.8-.8L22.4 4.6c.4-1.2-.4-1.8-1-1.1Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.3 14.4 18 7.2l-9.9 8.1-.4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MarqueeSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden min-h-[70vh] flex items-center scroll-mt-10"
      style={{ background: '#0C0C0C' }}
    >
      <div className="absolute inset-0 z-0 opacity-60">
        <ParticleWave />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center w-full">
        <FadeIn delay={0} y={20}>
          <p
            className="uppercase tracking-widest text-sm sm:text-base font-medium"
            style={{ color: '#D7E2EA', opacity: 0.85 }}
          >
            Больше наших проектов здесь
          </p>
        </FadeIn>

        <FadeIn delay={0.1} y={10}>
          <ArrowDown size={28} style={{ color: '#D7E2EA' }} />
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <LiquidGlassButton href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
            <TelegramIcon />
            Telegram
          </LiquidGlassButton>
        </FadeIn>

        <FadeIn delay={0.35} y={20}>
          <p
            className="mt-4 inline-flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-medium tracking-wide"
            style={{ color: '#D7E2EA' }}
          >
            <Phone size={20} />
            {PHONE_NUMBER}
          </p>
        </FadeIn>

        <FadeIn delay={0.45} y={20}>
          <a
            href={TELEGRAM_USERNAME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm sm:text-base tracking-wide transition-opacity duration-200 hover:opacity-70"
            style={{ color: '#D7E2EA', opacity: 0.75 }}
          >
            {TELEGRAM_USERNAME}
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
