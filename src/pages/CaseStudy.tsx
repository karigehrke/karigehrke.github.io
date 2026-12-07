import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CaptureFrame, ProjectArt } from '../components/WorkVisual';
import { caseStudies } from '../data/work';

const CaseStudy = () => {
  const { slug } = useParams();
  const index = caseStudies.findIndex((s) => s.slug === slug);
  if (index === -1) return <Navigate to="/projects" replace />;

  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const eyebrow = [study.role, study.client, study.year].filter(Boolean).join(' · ');

  return (
    <div className="min-h-screen bg-ink text-fg pt-16">
      {/* Header */}
      <section className="px-6 lg:px-12 pt-16 pb-14">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold text-muted hover:text-fg transition-colors mb-12"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            All work
          </Link>
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.3em] uppercase text-design mb-4">
                Case study {String(index + 1).padStart(2, '0')}
              </p>
              <motion.h1
                className="text-5xl lg:text-7xl font-black tracking-tighter text-fg leading-[0.95]"
                initial={{ y: 30 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {study.title}
              </motion.h1>
            </div>
            <p className="lg:col-span-5 text-lg text-fg-soft leading-relaxed">{study.summary}</p>
          </div>

          <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-line pt-6">
            <div>
              <dt className="text-xs tracking-[0.15em] uppercase text-muted mb-1">Role</dt>
              <dd className="text-sm font-semibold text-code">{eyebrow}</dd>
            </div>
            {study.status && (
              <div>
                <dt className="text-xs tracking-[0.15em] uppercase text-muted mb-1">Status</dt>
                <dd className="text-sm text-fg">{study.status}</dd>
              </div>
            )}
            {study.technologies.length > 0 && (
              <div className="col-span-2 lg:col-span-1">
                <dt className="text-xs tracking-[0.15em] uppercase text-muted mb-1">Stack</dt>
                <dd className="text-sm text-fg">{study.technologies.join(', ')}</dd>
              </div>
            )}
            {study.liveUrl && (
              <div className="lg:ml-auto">
                <dt className="sr-only">Live site</dt>
                <dd>
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold text-design hover:text-fg transition-colors"
                  >
                    View live
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {/* Visual */}
      <section className="px-6 lg:px-12 pb-20">
        <div className="max-w-7xl mx-auto">
          {study.video ? (
            <video
              src={study.video.src}
              poster={study.video.poster}
              aria-label={study.video.label}
              className="w-full border border-edge bg-surface"
              controls
              muted
              playsInline
              preload="metadata"
            />
          ) : study.capture ? (
            <div className="max-w-4xl">
              <CaptureFrame capture={study.capture} href={study.liveUrl} />
              <p className="mt-3 text-xs text-muted">
                Hover to scroll the page ·{' '}
                <a href={study.capture.src} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-fg">
                  View full capture
                </a>
              </p>
            </div>
          ) : (
            <div className="group aspect-[21/9] border border-edge">
              <ProjectArt art={study.art} />
            </div>
          )}
        </div>
      </section>

      {/* Story */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-7xl mx-auto">
          {study.sections.map((section) => (
            <div key={section.label} className="grid lg:grid-cols-12 gap-4 lg:gap-8 border-t border-line py-10">
              <h2 className="lg:col-span-3 text-xs tracking-[0.3em] uppercase text-muted pt-1">{section.label}</h2>
              <div className="lg:col-span-7 space-y-5">
                {(Array.isArray(section.body) ? section.body : [section.body]).map((para) => (
                  <p key={para} className="text-lg text-fg-soft leading-relaxed">{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Next */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-7xl mx-auto">
          <Link to={`/work/${next.slug}`} className="group block border-t border-line pt-10">
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-3">Next case study</p>
            <p className="flex items-center gap-4 text-3xl lg:text-5xl font-black tracking-tight text-fg group-hover:text-design transition-colors">
              {next.title}
              <ArrowRight className="h-8 w-8 shrink-0 group-hover:translate-x-2 transition-transform" />
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CaseStudy;
