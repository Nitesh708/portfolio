import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  ExternalLink, X, ArrowUpRight,
  Users, Zap, Database, Layers,
  Gamepad2, Wifi, Puzzle,
  Mail, ShieldCheck, FileDown, Palette, CalendarDays,
} from 'lucide-react';

interface Highlight { icon: React.ElementType; text: string }
interface Project {
  title: string;
  subtitle: string;
  dates: string;
  tagline: string;
  description: string;
  highlights: Highlight[];
  technologies: string[];
  live?: string;
  image?: string; // screenshot in /public/projects, e.g. '/projects/moment.png'
  accent: 'teal' | 'fuchsia';
}

const projects: Project[] = [
  {
    title: 'Moment',
    subtitle: 'Digital Invitation Platform',
    dates: 'Oct 2026 – Present',
    tagline: 'Animated digital invitations',
    description:
      'A full stack platform for creating and sharing animated digital invitations, with templates for weddings, birthdays, festivals, corporate events, and other occasions.',
    highlights: [
      { icon: Palette,     text: 'Invitation editor and responsive guest pages with schedules, venue maps, countdowns, and RSVP forms' },
      { icon: Mail,        text: 'Supabase for auth, invitation storage, guest replies, media uploads, and saved templates' },
      { icon: FileDown,    text: 'Reply tracking and CSV export for invitation management' },
      { icon: ShieldCheck, text: 'Access controls protecting user data' },
    ],
    technologies: ['Next.js', 'React', 'Supabase', 'Vercel'],
    live: 'https://moment-three-sigma.vercel.app/',
    accent: 'teal',
  },
  {
    title: 'Impostor Word Game',
    subtitle: 'Personal Project',
    dates: 'Apr 2026 – Present',
    tagline: 'Cross-platform multiplayer party game',
    description:
      'A cross-platform multiplayer party game for up to 10 players across React web and Flutter mobile (Android & macOS) via shared room codes. Real-time phases — lobby, word reveal, discussion, voting, results — synced with sub-100ms latency.',
    highlights: [
      { icon: Users,    text: 'Up to 10 concurrent players via shared room codes' },
      { icon: Zap,      text: 'Sub-100ms sync across all game phases via PartyKit WebSockets' },
      { icon: Database, text: '1000+ curated word pairs in Supabase with category & difficulty filtering' },
      { icon: Layers,   text: 'Configurable game modes, impostor count, and round timers' },
    ],
    technologies: ['React', 'Vite', 'PartyKit', 'Supabase', 'Netlify', 'Flutter'],
    live: 'https://imposter-word.netlify.app/',
    accent: 'fuchsia',
  },
  {
    title: 'Clue-Do',
    subtitle: 'Personal Project',
    dates: 'May 2026 – Jun 2026',
    tagline: 'Real-time multiplayer mystery deduction game',
    description:
      'A real-time multiplayer mystery deduction game inspired by Cluedo (originally titled Crimson Manor), where players gather clues, eliminate suspects, and identify the correct suspect, weapon, and location.',
    highlights: [
      { icon: Wifi,     text: 'PartyKit WebSockets for low-latency, synchronized game state across all players' },
      { icon: Gamepad2, text: 'Room management, turn-based gameplay, and game progression on an event-driven architecture' },
      { icon: Puzzle,   text: 'Clue-sharing mechanics and dynamic suspect elimination' },
      { icon: Database, text: 'Supabase for persistent game data; automated Netlify deployments' },
    ],
    technologies: ['React', 'Vite', 'PartyKit', 'Supabase', 'Netlify'],
    live: 'https://clue-do.netlify.app/',
    accent: 'teal',
  },
];

/* ─── Accent helper ─────────────────────────────────────────────────── */
const a = (accent: 'teal' | 'fuchsia') =>
  accent === 'teal'
    ? {
        text:        'text-teal-400',
        textMuted:   'text-teal-400/60',
        border:      'border-teal-400/25',
        bg:          'bg-teal-400/10',
        gradFrom:    'from-teal-950/70',
        badgeBg:     'bg-teal-400',
        badgeText:   'text-[#0d0d1a]',
        btnPrimary:  'bg-teal-400 hover:bg-teal-300 text-[#0d0d1a]',
        iconModal:   'bg-teal-400/10 text-teal-400',
        tagBorder:   'border-teal-500/25 text-teal-400 hover:bg-teal-500/10 hover:border-teal-500/50',
      }
    : {
        text:        'text-fuchsia-400',
        textMuted:   'text-fuchsia-400/60',
        border:      'border-fuchsia-400/25',
        bg:          'bg-fuchsia-400/10',
        gradFrom:    'from-fuchsia-950/70',
        badgeBg:     'bg-fuchsia-500',
        badgeText:   'text-white',
        btnPrimary:  'bg-fuchsia-500 hover:bg-fuchsia-400 text-white',
        iconModal:   'bg-fuchsia-400/10 text-fuchsia-400',
        tagBorder:   'border-fuchsia-500/25 text-fuchsia-400 hover:bg-fuchsia-500/10 hover:border-fuchsia-500/50',
      };

/* ─── Animation variants ─────────────────────────────────────────────── */
const container: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};
const cardV: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

/* ─── Thumbnail (screenshot → live preview → decorative fallback) ───── */
function Thumb({ project, index }: { project: Project; index: number }) {
  const ac = a(project.accent);
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = project.image && !imgFailed;

  return (
    <div className={`relative w-full shrink-0 aspect-[16/10] overflow-hidden rounded-lg bg-gradient-to-br ${ac.gradFrom} via-[#0f0f1e] to-[#1a1a2b]`}>
      {showImage ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      ) : project.live ? (
        <iframe
          src={project.live}
          title={`${project.title} preview`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          sandbox="allow-scripts allow-same-origin"
          className="absolute top-0 left-0 w-[400%] h-[400%] origin-top-left scale-[0.25] border-0 pointer-events-none bg-[#0d0d1a]"
        />
      ) : (
        <>
          <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full border ${ac.border} opacity-30`} />
          <span className={`absolute -bottom-2 left-1 text-7xl font-black ${ac.text} opacity-10 leading-none select-none`}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </>
      )}
      {/* open-details hint, like LinkedIn's link badge */}
      <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
        <span className="p-2.5 rounded-full bg-black/70 text-white">
          <ArrowUpRight className="w-5 h-5" />
        </span>
      </span>
    </div>
  );
}

/* ─── Card (LinkedIn-style row) ──────────────────────────────────────── */
function Card({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const ac = a(project.accent);

  return (
    <motion.article
      variants={cardV}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="group flex flex-col gap-4 bg-[#12121f] rounded-xl p-4 cursor-pointer border border-white/5 hover:border-white/15 transition-colors"
      onClick={onOpen}
    >
      <Thumb project={project} index={index} />

      <div className="flex flex-col flex-1 min-w-0">
        <h3 className="text-lg font-bold text-white leading-snug">{project.title}</h3>
        <p className="text-sm text-gray-400 mt-0.5">{project.subtitle}</p>
        <p className="flex items-center gap-1.5 text-xs text-gray-500 mt-1 whitespace-nowrap">
          <CalendarDays className="w-3.5 h-3.5" /> {project.dates}
        </p>
        <p className={`text-sm font-semibold ${ac.text} mt-2`}>{project.tagline}</p>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mt-1">{project.description}</p>

        <div className="mt-auto pt-3 flex flex-wrap items-center gap-1.5">
          {project.technologies.map((t) => (
            <span key={t} className={`px-2.5 py-0.5 ${ac.bg} ${ac.text} border ${ac.border} rounded-full text-xs font-semibold`}>
              {t}
            </span>
          ))}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`ml-auto inline-flex items-center gap-1 text-xs font-semibold ${ac.text} hover:underline`}
            >
              Live <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Modal ──────────────────────────────────────────────────────────── */
function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ac = a(project.accent);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
      style={{ background: 'rgba(5,5,15,0.80)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 28 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{    opacity: 0, scale: 0.93, y: 28 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#13131f] rounded-2xl"
        style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 40px 80px rgba(0,0,0,0.8)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* accent bar */}
        <div className={`h-1 w-full rounded-t-2xl ${ac.badgeBg}`} />

        <div className="p-7 md:p-9">
          {/* close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-xl text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* title block */}
          <div className="mb-6 pr-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">{project.title}</h3>
            <p className={`text-sm font-semibold ${ac.text}`}>{project.subtitle} · {project.dates}</p>
          </div>

          {/* description */}
          <p className="text-gray-400 text-[15px] leading-relaxed mb-7">{project.description}</p>

          {/* highlights */}
          <div className="grid sm:grid-cols-2 gap-3 mb-7">
            {project.highlights.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-start gap-3 bg-[#0f0f1c] rounded-xl p-4">
                <div className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${ac.iconModal}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-gray-300 text-sm leading-snug">{text}</span>
              </div>
            ))}
          </div>

          {/* tech tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.map((tech) => (
              <span key={tech} className={`px-3 py-1 bg-[#0f0f1c] border rounded-full text-xs font-medium cursor-default transition-colors ${ac.tagBorder}`}>
                {tech}
              </span>
            ))}
          </div>

          {/* actions */}
          {project.live && <div className="flex gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors ${ac.btnPrimary}`}
            >
              <ExternalLink className="w-4 h-4" /> Live App
            </a>
          </div>}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Section ────────────────────────────────────────────────────────── */
export default function Projects() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section
      id="projects"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0a0a18 0%, #111127 50%, #0a0a18 100%)' }}
    >
      {/* ambient glows */}
      <div className="absolute top-32 left-8 w-80 h-80 rounded-full opacity-[0.035] blur-3xl pointer-events-none" style={{ background: '#14b8a6' }} />
      <div className="absolute bottom-32 right-8 w-80 h-80 rounded-full opacity-[0.035] blur-3xl pointer-events-none" style={{ background: '#ec4899' }} />

      <div className="container mx-auto px-6 md:px-12 lg:px-24">

        {/* heading */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-teal-400 mb-4 tracking-tight">
            Featured <span className="text-fuchsia-500">Projects</span>
          </h2>
          <div className="h-1 w-20 bg-fuchsia-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-500 text-base md:text-lg max-w-lg mx-auto">
            Things I've built — click any card to explore the details
          </p>
        </motion.div>

        {/* grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {projects.map((p, i) => (
            <Card key={i} project={p} index={i} onOpen={() => setSelected(i)} />
          ))}
        </motion.div>

      </div>

      {/* modal */}
      <AnimatePresence>
        {selected !== null && (
          <Modal project={projects[selected]} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
