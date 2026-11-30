import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CaseStudyThumb } from '../components/WorkVisual';
import { caseStudies, otherWork } from '../data/work';

const SectionLabel = ({ index, children }: { index: string; children: ReactNode }) => (
  <p className="flex items-baseline gap-4 text-xs tracking-[0.3em] uppercase text-muted mb-8">
    <span className="font-mono text-design tracking-normal">{index}</span>
    {children}
  </p>
);

/* Each case study is one wide card; the visual swaps sides for rhythm */
const CaseStudies = () => (
  <section className="px-6 lg:px-12 pb-28">
    <div className="max-w-7xl mx-auto">
      <SectionLabel index="01">Case studies</SectionLabel>
      <ol className="space-y-6">
        {caseStudies.map((study, i) => {
          const flipped = i % 2 === 1;
          return (
            <motion.li
              key={study.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
            >
              <Link
                to={`/work/${study.slug}`}
                className="group grid lg:grid-cols-12 border border-line hover:border-edge bg-surface/40 transition-colors"
              >
                <div className={`lg:col-span-7 aspect-[16/10] overflow-hidden ${flipped ? 'lg:order-2' : ''}`}>
                  <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.02]">
                    <CaseStudyThumb study={study} />
                  </div>
                </div>
                <div className="lg:col-span-5 flex flex-col p-6 lg:p-10">
                  <p className="font-mono text-xs text-design mb-6">{String(i + 1).padStart(2, '0')}</p>
                  <p className="text-xs tracking-[0.15em] uppercase text-code font-semibold mb-3">
                    {[study.role, study.client, study.year].filter(Boolean).join(' · ')}
                  </p>
                  <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-fg leading-tight mb-4">{study.title}</h2>
                  <p className="text-fg-soft leading-relaxed">{study.summary}</p>
                  <span className="mt-auto pt-8 inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold text-fg group-hover:text-design transition-colors">
                    Read case study
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.li>
          );
        })}
      </ol>
    </div>
  </section>
);

/* Everything else, one line each */
const OtherWorkList = () => (
  <section className="px-6 lg:px-12 pb-32">
    <div className="max-w-7xl mx-auto">
      <SectionLabel index="02">Other work</SectionLabel>
      <ul className="border-b border-line">
        {otherWork.map((item) => {
          const Row = item.liveUrl ? 'a' : 'div';
          return (
            <li key={item.title} className="border-t border-line">
              <Row
                {...(item.liveUrl ? { href: item.liveUrl, target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group grid grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_10rem_6.5rem_1.5rem] items-baseline gap-x-6 gap-y-1 py-4"
              >
                <span className="font-bold text-fg group-hover:text-design transition-colors">{item.title}</span>
                <span className="row-start-2 lg:row-start-auto text-sm text-fg-soft">{item.note}</span>
                <span className="hidden lg:block whitespace-nowrap text-xs tracking-[0.1em] uppercase text-muted">{item.group}</span>
                <span className="col-start-2 row-start-1 lg:col-start-auto lg:row-start-auto whitespace-nowrap text-xs font-mono text-muted text-right">{item.year}</span>
                <span className="hidden lg:flex justify-end">
                  {item.liveUrl && (
                    <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-design transition-colors" aria-label="Opens live site" />
                  )}
                </span>
              </Row>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

const Projects = () => (
  <div className="min-h-screen bg-ink text-fg pt-16">
    {/* Header */}
    <section className="px-6 lg:px-12 pt-20 pb-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">Selected Work</p>
          <motion.h1
            className="text-5xl lg:text-7xl font-black tracking-tighter text-fg leading-none"
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Projects
          </motion.h1>
        </div>
        <p className="lg:col-span-5 text-fg-soft leading-relaxed">
          Three case studies on design, code, and the tools that keep them in sync, plus the platform work around them.
        </p>
      </div>
    </section>

    <CaseStudies />
    <OtherWorkList />

    {/* CTA */}
    <section className="px-6 lg:px-12 pb-32">
      <div className="max-w-7xl mx-auto border-t border-line pt-16">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-3xl lg:text-5xl font-black text-fg leading-tight">
              Want to build<br />
              something together?
            </h2>
          </div>
          <div className="lg:col-span-3 lg:col-start-10">
            <Link
              to="/contact"
              className="group flex items-center justify-between border border-edge hover:border-design px-6 py-4 transition-all duration-300 hover:bg-design/5"
            >
              <span className="text-xs tracking-[0.15em] uppercase font-semibold text-fg group-hover:text-design transition-colors">Get in touch</span>
              <ArrowRight className="h-4 w-4 text-muted group-hover:text-design group-hover:translate-x-1 transition-all duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Projects;
