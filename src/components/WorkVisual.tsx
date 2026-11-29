import type { Art, CaseStudy } from '../data/work';

const blueprintGrid = {
  backgroundImage:
    'linear-gradient(rgb(var(--line)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--line)) 1px, transparent 1px)',
  backgroundSize: '32px 32px',
};

const domainInks = ['bg-design', 'bg-code', 'bg-overlap'];

/* compact shrinks the art to fit small thumbnails */
export const ProjectArt = ({ art, compact = false }: { art?: Art; compact?: boolean }) => (
  <div className="w-full h-full flex items-center justify-center isolate bg-surface" style={compact ? { ...blueprintGrid, backgroundSize: '12px 12px' } : blueprintGrid} aria-hidden="true">
    <div className={`flex items-center justify-center isolate ${compact ? 'scale-[0.4]' : ''}`}>
      {art === 'overprint' && (
        <>
          <span className="h-24 w-24 lg:h-36 lg:w-36 rounded-full bg-design transition-transform duration-500 group-hover:translate-x-4" />
          <span className="-ml-10 lg:-ml-14 h-24 w-24 lg:h-36 lg:w-36 rounded-full bg-code mix-blend-screen transition-transform duration-500 group-hover:-translate-x-4" />
        </>
      )}
      {art === 'diff' && (
        <>
          <span className="h-24 w-36 lg:h-36 lg:w-56 rounded-md bg-design transition-transform duration-500 group-hover:translate-x-3" />
          <span className="-ml-28 lg:-ml-44 mt-8 lg:mt-12 h-24 w-36 lg:h-36 lg:w-56 rounded-md bg-code mix-blend-screen transition-transform duration-500 group-hover:-translate-x-3 group-hover:-translate-y-4" />
        </>
      )}
      {art === 'stack' && (
        <>
          <span className="h-16 w-16 lg:h-20 lg:w-20 bg-design" />
          <span className="-ml-6 lg:-ml-8 h-16 w-16 lg:h-20 lg:w-20 rounded-xl bg-code mix-blend-screen" />
          <span className="-ml-6 lg:-ml-8 h-16 w-16 lg:h-20 lg:w-20 rounded-full bg-overlap mix-blend-screen" />
        </>
      )}
      {/* One codebase, seven domains: a single bar feeding seven tiles */}
      {art === 'domains' && (
        <div className="flex flex-col items-center gap-4 lg:gap-6">
          <span className="h-4 lg:h-5 w-56 lg:w-[22rem] rounded-sm bg-fg/90" />
          <div className="flex gap-2 lg:gap-3">
            {Array.from({ length: 7 }, (_, i) => (
              <span
                key={i}
                className={`h-12 w-6 lg:h-20 lg:w-10 rounded-sm ${domainInks[i % 3]} transition-transform duration-500 group-hover:-translate-y-2`}
                style={{ transitionDelay: `${i * 40}ms` }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

/* A full-page capture in a browser frame; it scrolls top to bottom on hover or keyboard focus */
export const CaptureFrame = ({ capture, href }: { capture: NonNullable<CaseStudy['capture']>; href?: string }) => {
  const Frame = href ? 'a' : 'div';
  return (
    <Frame
      {...(href ? { href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `Visit ${capture.host}` } : {})}
      className="group block border border-edge bg-surface"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-edge" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-design" />
        <span className="-ml-1.5 h-2.5 w-2.5 rounded-full bg-code mix-blend-screen" />
        <span className="ml-3 text-xs font-mono text-muted truncate">{capture.host}</span>
      </div>
      <div
        role="img"
        aria-label={capture.alt}
        className="aspect-[16/11] bg-no-repeat bg-[length:100%_auto] bg-top transition-[background-position] duration-[9000ms] ease-linear motion-reduce:transition-none group-hover:bg-bottom group-focus-visible:bg-bottom"
        style={{ backgroundImage: `url(${capture.src})` }}
      />
    </Frame>
  );
};

/* Static visual for a case study card: the top of the capture, a demo poster, or the art panel */
export const CaseStudyThumb = ({ study, compact = false }: { study: CaseStudy; compact?: boolean }) => {
  if (study.capture) {
    return <img src={study.capture.src} alt="" className="w-full h-full object-cover object-top" />;
  }
  if (study.video?.poster) {
    return <img src={study.video.poster} alt="" className="w-full h-full object-cover" />;
  }
  return <ProjectArt art={study.art} compact={compact} />;
};
