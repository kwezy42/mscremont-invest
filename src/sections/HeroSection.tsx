import { useState } from 'react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import { ParticleWave } from '../components/ParticleWave';

const NAV_LINKS = [
  { label: 'О нас', href: '#about' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Контакты', href: '#contact' },
];

const PORTRAIT_URL = '/assets/house-icon.png';

export default function HeroSection() {
  const [magnetPaused, setMagnetPaused] = useState(false);

  return (
    <section
      className="relative h-screen flex flex-col"
      style={{ overflowX: 'clip' }}
    >
      {/* Particle wave background behind the house icon */}
      <div className="absolute inset-0 z-0 opacity-70 overflow-hidden">
        <ParticleWave />
      </div>

      {/* Navbar */}
      <FadeIn
        delay={0}
        y={-20}
        as="nav"
        className="relative z-20 flex justify-between flex-wrap gap-2 px-4 sm:px-6 md:px-10 pt-6 md:pt-8"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="group relative text-base sm:text-xl md:text-2xl lg:text-[1.8rem] font-medium uppercase tracking-wider px-3 py-2 sm:px-4"
            style={{ color: '#D7E2EA' }}
          >
            <span className="relative transition-opacity duration-200 group-hover:opacity-70">
              {link.label}
            </span>
            <span
              className="absolute left-3 right-3 sm:left-4 sm:right-4 -bottom-0.5 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
              style={{ background: '#D7E2EA' }}
            />
          </a>
        ))}
      </FadeIn>

      {/* Hero Heading */}
      <div className="relative z-20 overflow-hidden mt-16 sm:mt-14 md:mt-12 px-6 md:px-10">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading text-[10vw] sm:text-[9vw] md:text-[7.5vw] lg:text-[6.5vw] font-bold tracking-normal leading-[1.05] text-center">
            Инвест ремонт Москва
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[220px] sm:w-[320px] md:w-[400px] lg:w-[480px]"
      >
        <FadeIn delay={0.6} y={30}>
          {/* Outer wrapper plays a slow, self-running float — works on phone
              and desktop alike, independent of the mouse-driven Magnet effect. */}
          <div className={magnetPaused ? '' : 'animate-float-house'}>
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
              disabled={magnetPaused}
            >
              <button
                type="button"
                onClick={() => setMagnetPaused((prev) => !prev)}
                aria-pressed={magnetPaused}
                aria-label={magnetPaused ? 'Возобновить анимацию домика' : 'Остановить анимацию домика'}
                title={magnetPaused ? 'Нажмите, чтобы возобновить анимацию' : 'Нажмите, чтобы остановить анимацию'}
                className="block w-full cursor-pointer bg-transparent border-none p-0 outline-none focus:outline-none focus-visible:outline-none select-none"
              >
                <img
                  src={PORTRAIT_URL}
                  alt="Логотип — дом"
                  className="w-full h-auto select-none pointer-events-none"
                  draggable={false}
                />
              </button>
            </Magnet>
          </div>
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex justify-end pb-7 sm:pb-8 md:pb-10 px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-end gap-5 sm:gap-6 max-w-[320px] sm:max-w-[380px] md:max-w-[440px]">
          <FadeIn delay={0.35} y={20}>
            <p
              className="font-normal leading-relaxed text-right"
              style={{ color: '#D7E2EA', fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)' }}
            >
              Ремонт без головной боли: просто доверьтесь профессионалам, а мы возьмём на себя все заботы — от замера до финишной уборки.
            </p>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
