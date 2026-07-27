import React, { useRef, useState } from 'react';
import { MotionValue } from 'framer-motion';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import LiveProjectButton from '../components/LiveProjectButton';
import Lightbox from '../components/Lightbox';

interface Project {
  number: string;
  name: string;
  category: string;
  images: string[];
  /** Indices (into `images`) of the 3 cover photos shown on the homepage
   *  card, in order: кровать (bed), стол (table), душ (shower). */
  coverIndices: [number, number, number];
}

const project1Images = Array.from({ length: 9 }, (_, i) => `/assets/projects/1/img${i + 1}.jpg`);
const project2Images = Array.from({ length: 8 }, (_, i) => `/assets/projects/2/img${i + 1}.jpg`);

const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'ЖК Highway. 3 месяца, 2,4 млн, продажа за 2 недели выше рынка.\nИнвест-ремонт с бетона, который окупается мгновенно.',
    category: 'Студия',
    images: project1Images,
    // маленькие фото: душ (img3), стол (img4); большое фото: кровать (img2)
    coverIndices: [2, 3, 1],
  },
  {
    number: '02',
    name: 'ЖК Highway. Ремонт «под ключ» с нуля.\nЗа 3 месяца превращаем бетон в доходный актив. Бюджет 2,7 млн — полностью готовый интерьер.',
    category: 'Студия',
    images: project2Images,
    // маленькие фото: душ (img5), стол (img2); большое фото: кровать (img4)
    coverIndices: [4, 1, 3],
  },
];

const TOTAL_CARDS = PROJECTS.length;

function ProjectCard({
  project,
  index,
  onOpenGallery,
  scrollYProgress,
}: {
  project: Project;
  index: number;
  onOpenGallery: (projectIndex: number, imageIndex: number) => void;
  scrollYProgress: MotionValue<number>;
}) {
  const sliceStart = index / TOTAL_CARDS;
  const sliceEnd = (index + 1) / TOTAL_CARDS;
  const isLast = index === TOTAL_CARDS - 1;

  const rawY = useTransform(
    scrollYProgress,
    [sliceStart, sliceEnd],
    index === 0 ? ['0%', '0%'] : ['45%', '0%']
  );
  const rawOpacity = useTransform(
    scrollYProgress,
    [sliceStart, sliceEnd],
    index === 0 ? [1, 1] : [0.4, 1]
  );

  const nextStart = sliceEnd;
  const nextEnd = Math.min(sliceEnd + 1 / TOTAL_CARDS, 1);
  const rawScale = useTransform(scrollYProgress, [nextStart, nextEnd], [1, isLast ? 1 : 0.95]);

  // Springs make the entrance feel smooth and light rather than tightly
  // glued 1:1 to the scroll wheel.
  const spring = { stiffness: 260, damping: 32, mass: 0.6 };
  const y = useSpring(rawY, spring);
  const opacity = useSpring(rawOpacity, spring);
  const scale = useSpring(rawScale, spring);

  return (
    <motion.div
      style={{ y, opacity, scale, zIndex: index }}
      className="absolute inset-0 flex items-center justify-center px-1"
    >
      <div
        className="w-full h-full rounded-[32px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 overflow-hidden"
        style={{ background: '#0C0C0C' }}
      >
        {/* Top row */}
        <div className="flex items-center gap-3 sm:gap-8 flex-wrap">
          <span
            className="font-black"
            style={{ color: '#D7E2EA', fontSize: 'clamp(2.2rem, 8vw, 140px)', lineHeight: 1 }}
          >
            {project.number}
          </span>
          <div className="flex flex-col gap-1 min-w-0">
            <span
              className="uppercase tracking-widest text-xs sm:text-sm"
              style={{ color: '#D7E2EA', opacity: 0.6 }}
            >
              {project.category}
            </span>
            <span
              className="font-medium normal-case whitespace-pre-line leading-snug max-w-2xl"
              style={{ color: '#D7E2EA', fontSize: 'clamp(0.9rem, 1.8vw, 1.4rem)' }}
            >
              {project.name}
            </span>
          </div>
          <div className="ml-auto">
            <LiveProjectButton onClick={() => onOpenGallery(index, 0)} />
          </div>
        </div>

        {/* Bottom row: image grid — always кровать / стол / душ, clipped so
            nothing can spill past the card's rounded border. */}
        <button
          type="button"
          onClick={() => onOpenGallery(index, project.coverIndices[0])}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1 min-h-0 overflow-hidden text-left cursor-pointer group"
          aria-label={`Открыть все фото проекта ${project.number}`}
        >
          <div className="flex flex-row sm:flex-col gap-3 sm:gap-4 sm:w-[40%] min-h-0 overflow-hidden">
            <img
              src={project.images[project.coverIndices[0]]}
              alt={`${project.category} — душ`}
              className="w-1/2 sm:w-full h-[90px] sm:h-auto flex-1 object-cover rounded-[22px] sm:rounded-[40px] md:rounded-[50px] transition-opacity duration-200 group-hover:opacity-80"
              style={{ minHeight: 0 }}
            />
            <img
              src={project.images[project.coverIndices[1]]}
              alt={`${project.category} — стол`}
              className="w-1/2 sm:w-full h-[90px] sm:h-auto flex-1 object-cover rounded-[22px] sm:rounded-[40px] md:rounded-[50px] transition-opacity duration-200 group-hover:opacity-80"
              style={{ minHeight: 0 }}
            />
          </div>
          <div className="relative sm:w-[60%] flex-1 min-h-[110px] sm:min-h-0 overflow-hidden rounded-[22px] sm:rounded-[40px] md:rounded-[50px]">
            <img
              src={project.images[project.coverIndices[2]]}
              alt={`${project.category} — кровать`}
              className="w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-80"
            />
            <span
              className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[0.65rem] sm:text-sm uppercase tracking-widest"
              style={{ background: 'rgba(12,12,12,0.7)', color: '#D7E2EA', border: '1px solid #D7E2EA' }}
            >
              Все фото ({project.images.length})
            </span>
          </div>
        </button>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [gallery, setGallery] = useState<{ projectIndex: number; imageIndex: number } | null>(null);
  const [activeDot, setActiveDot] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const openGallery = (projectIndex: number, imageIndex: number) => {
    setGallery({ projectIndex, imageIndex });
  };

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.max(0, Math.min(TOTAL_CARDS - 1, Math.floor(latest * TOTAL_CARDS)));
    setActiveDot(idx);
  });

  const scrollToProject = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_CARDS - 1, targetIndex));
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const containerHeight = container.offsetHeight;
    const sliceHeight = containerHeight / TOTAL_CARDS;
    // Aim for the middle of that project's scroll slice, where it's fully settled.
    const target = containerTop + clamped * sliceHeight + sliceHeight * 0.6;

    window.scrollTo({ top: target, behavior: 'smooth' });
    setActiveDot(clamped);
  };

  return (
    <section
      id="projects"
      className="relative z-10 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-4 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#0C0C0C' }}
    >
      <h2
        className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Проекты
      </h2>

      {/* Single scroll-linked container — avoids stacking multiple independent
          `position: sticky` elements, which caused duplicated/ghosted image renders. */}
      <div ref={containerRef} style={{ height: `${TOTAL_CARDS * 80}vh` }} className="relative">
        <div className="sticky top-[5rem] md:top-[6.5rem] h-[72vh] sm:h-[76vh] flex flex-col gap-4 sm:gap-6">
          <div className="relative flex-1 min-h-0">
            {PROJECTS.map((project, i) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={i}
                onOpenGallery={openGallery}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>

          {/* Manual navigation — click through projects instead of only scrolling */}
          <div className="flex items-center justify-center gap-5 sm:gap-6 flex-shrink-0">
            <button
              type="button"
              onClick={() => scrollToProject(activeDot - 1)}
              aria-label="Предыдущий проект"
              className="rounded-full p-2 transition-colors duration-200 hover:bg-white/10"
              style={{ color: '#D7E2EA' }}
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex items-center gap-2.5">
              {PROJECTS.map((project, i) => (
                <button
                  key={project.number}
                  type="button"
                  onClick={() => scrollToProject(i)}
                  aria-label={`Перейти к проекту ${i + 1}`}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: activeDot === i ? 26 : 8,
                    height: 8,
                    background: activeDot === i ? '#D7E2EA' : 'rgba(215,226,234,0.35)',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToProject(activeDot + 1)}
              aria-label="Следующий проект"
              className="rounded-full p-2 transition-colors duration-200 hover:bg-white/10"
              style={{ color: '#D7E2EA' }}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      {gallery && (
        <Lightbox
          images={PROJECTS[gallery.projectIndex].images}
          index={gallery.imageIndex}
          title={PROJECTS[gallery.projectIndex].category}
          onClose={() => setGallery(null)}
          onIndexChange={(newIndex) =>
            setGallery({ projectIndex: gallery.projectIndex, imageIndex: newIndex })
          }
        />
      )}
    </section>
  );
}
