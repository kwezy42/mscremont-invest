import FadeIn from '../components/FadeIn';

const SERVICES = [
  { number: '01', name: 'Ремонт квартир под ключ' },
  { number: '02', name: 'Хоумстейджинг квартир' },
  { number: '03', name: 'Инвест ремонт под аренду/перепродажу' },
  { number: '04', name: 'Планировка и расставление мебели' },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#FFFFFF' }}
    >
      <h2
        className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ color: '#0C0C0C', fontSize: 'clamp(2.2rem, 7vw, 90px)' }}
      >
        Чем можем быть вам полезны
      </h2>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1}>
            <div
              className="flex items-center gap-6 sm:gap-10 py-8 sm:py-10 md:py-12"
              style={{
                borderBottom:
                  i < SERVICES.length - 1 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
                borderTop: i === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
              }}
            >
              <span
                className="font-black flex-shrink-0"
                style={{ color: '#0C0C0C', fontSize: 'clamp(3rem, 10vw, 140px)', lineHeight: 1 }}
              >
                {service.number}
              </span>
              <h3
                className="font-medium uppercase"
                style={{ color: '#0C0C0C', fontSize: 'clamp(1.1rem, 2.6vw, 2.3rem)' }}
              >
                {service.name}
              </h3>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
