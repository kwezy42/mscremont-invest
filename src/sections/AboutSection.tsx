import { Hammer, Ruler, PaintBucket, HardHat } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';

const ABOUT_TEXT =
  'Мы — команда, для которой ремонт и дизайн недвижимости стали делом жизни с 2013 года. За это время мы прошли через сотни метров коммуникаций, тонны материалов и множество счастливых историй преображения пространств. Мы знаем, где подстерегают подводные камни, и умеем создавать не просто красивые, а продуманные и надежные интерьеры.';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
      style={{ background: '#0C0C0C' }}
    >
      {/* Corner decorations — renovation-themed icons, monochrome */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[6%] left-[2%] sm:left-[4%] md:left-[6%]"
      >
        <Ruler
          className="w-[70px] h-[70px] sm:w-[100px] sm:h-[100px] md:w-[130px] md:h-[130px]"
          style={{ color: '#D7E2EA', opacity: 0.18 }}
          strokeWidth={1}
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[10%] left-[3%] sm:left-[6%] md:left-[10%]"
      >
        <PaintBucket
          className="w-[60px] h-[60px] sm:w-[85px] sm:h-[85px] md:w-[110px] md:h-[110px]"
          style={{ color: '#D7E2EA', opacity: 0.18 }}
          strokeWidth={1}
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[6%] right-[2%] sm:right-[4%] md:right-[6%]"
      >
        <Hammer
          className="w-[70px] h-[70px] sm:w-[100px] sm:h-[100px] md:w-[130px] md:h-[130px]"
          style={{ color: '#D7E2EA', opacity: 0.18 }}
          strokeWidth={1}
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[10%] right-[3%] sm:right-[6%] md:right-[10%]"
      >
        <HardHat
          className="w-[75px] h-[75px] sm:w-[105px] sm:h-[105px] md:w-[135px] md:h-[135px]"
          style={{ color: '#D7E2EA', opacity: 0.18 }}
          strokeWidth={1}
        />
      </FadeIn>

      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          О нас
        </h2>
      </FadeIn>

      <div className="relative mt-10 sm:mt-14 md:mt-16">
        <AnimatedText
          text={ABOUT_TEXT}
          className="text-center font-medium leading-relaxed max-w-[640px]"
          style={{ color: '#D7E2EA', fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />
      </div>

      <div className="relative mt-16 sm:mt-20 md:mt-24">
        <ContactButton href="https://t.me/alexxx_199" />
      </div>
    </section>
  );
}
