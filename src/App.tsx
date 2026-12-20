import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Moon,
  Sun,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ContactSection } from './components/ContactSection';
import { DashboardModal, type ModalContent } from './components/DashboardModal';
import {
  CERTIFICATIONS,
  DASHBOARD_PROJECT,
  EXPERIENCES,
  LANGUAGES,
  MARQUEE_ITEMS,
  PROFILE,
  RESEARCH_PROJECT,
  SKILLS,
} from './data/portfolio';

type ProjectFilter = 'all' | 'dashboard' | 'research';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [photoError, setPhotoError] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [activeModal, setActiveModal] = useState<ModalContent>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light') {
      setIsDark(false);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  const showDashboard = projectFilter === 'all' || projectFilter === 'dashboard';
  const showResearch = projectFilter === 'all' || projectFilter === 'research';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-200">
        <Navbar />

        <main>
          {/* 1. HERO SPLIT SECTION */}
          <section id="profil" className="relative pt-10 pb-16 md:pt-14 md:pb-24">
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              {/* Quiet Hero Utility Line: Kicker + Theme Switch */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400">
                  {PROFILE.headline}
                  <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                  {PROFILE.location}
                </p>

                <button
                  type="button"
                  onClick={() => setIsDark((prev) => !prev)}
                  aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111318] px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors whitespace-nowrap shrink-0"
                >
                  {isDark ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      Mode Terang
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      Mode Gelap
                    </>
                  )}
                </button>
              </div>

              {/* Balanced 2-Column Split */}
              <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Left Column: Typography + Lead + Single Dominant CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-center lg:col-span-7"
                >
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.06] tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
                    {PROFILE.fullName}
                  </h1>

                  <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {PROFILE.summary}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#proyek"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-zinc-900 dark:bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                    >
                      Lihat Dashboard Proyek
                      <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      Hubungi via WhatsApp
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Direct quick profile links */}
                  <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-200 dark:border-zinc-800/80 pt-6 text-xs text-zinc-500 dark:text-zinc-400">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                    >
                      {PROFILE.linkedinDisplay}
                    </a>
                    <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                      ·
                    </span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                    >
                      {PROFILE.githubDisplay}
                    </a>
                    <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveModal('cv')}
                      className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                    >
                      Pratinjau CV PDF
                    </button>
                  </div>
                </motion.div>

                {/* Right Column: Editorial Portrait Frame */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <div className="relative mx-auto aspect-[3/4] w-full max-w-sm lg:max-w-none lg:h-full lg:min-h-[420px] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#0d1d4a]">
                    {!photoError ? (
                      <img
                        src={PROFILE.photoUrl}
                        alt="Potret profesional Sulasmi Harahap, S.Kom."
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-950 to-zinc-900 text-zinc-100 p-8 text-center">
                        <span className="font-display text-5xl font-semibold tracking-tight">SH</span>
                        <span className="mt-2 text-sm text-zinc-300">{PROFILE.shortName}</span>
                      </div>
                    )}

                    {/* Subtle contrast scrim harmonizing the blue studio backdrop with dark mode */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/15 to-blue-950/20"
                    />

                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="text-xs font-medium text-blue-300">
                        {PROFILE.education.institution}
                      </p>
                      <p className="mt-1 font-display text-lg font-semibold text-white">
                        {PROFILE.education.degree}
                      </p>
                      <p className="mt-0.5 font-mono text-xs tabular-nums text-zinc-300">
                        {PROFILE.education.period} · IPK {PROFILE.education.gpa}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Full-width 4-Column Key Metrics Row directly below split */}
              <div className="mt-14 grid grid-cols-2 gap-y-8 gap-x-6 border-t border-zinc-200 dark:border-zinc-800/80 pt-8 md:grid-cols-4 md:gap-8">
                {PROFILE.metrics.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.14 + idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <p className="font-display font-semibold tabular-nums text-2xl md:text-3xl tracking-tight text-zinc-900 dark:text-zinc-50">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs md:text-sm leading-snug text-zinc-600 dark:text-zinc-400">
                      {metric.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Subtle Animated Marquee Divider Ribbon */}
          <div
            aria-hidden="true"
            className="marquee-wrapper overflow-hidden border-y border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/60 dark:bg-[#0D0E12] py-3.5 select-none"
          >
            <div className="animate-marquee items-center gap-8 text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="text-blue-600/60 dark:text-blue-400/60">·</span>
                </span>
              ))}
            </div>
          </div>

          {/* 2. PENGALAMAN KERJA & KEAHLIAN UTAMA */}
          <section id="pengalaman" className="py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-12">
                <div>
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    Rekam Jejak
                  </p>
                  <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 [text-wrap:balance]">
                    Pengalaman Kerja
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Lebih dari 5 tahun menjaga ketelitian transaksi, komunikasi pelanggan, serta pelaporan stok dan penjualan harian.
                </p>
              </div>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
                {EXPERIENCES.map((exp, idx) => (
                  <motion.article
                    key={exp.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-10"
                  >
                    <div className="md:col-span-4 space-y-1.5">
                      <p className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400">
                        {exp.period}
                      </p>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                        {exp.company}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{exp.type}</p>
                    </div>

                    <div className="md:col-span-8">
                      <h4 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                        {exp.role}
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {exp.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex gap-3 text-sm md:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                ))}
              </div>

              {/* Keahlian Utama: Clean 3x2 editorial grid */}
              <div className="mt-20">
                <div className="mb-10">
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    Kompetensi Inti
                  </p>
                  <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    Keahlian Utama
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {SKILLS.map((skill, idx) => (
                    <motion.div
                      key={skill.index}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="border-t border-zinc-200 dark:border-zinc-800/80 pt-5"
                    >
                      <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                        {skill.index}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                        {skill.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {skill.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 3. PROYEK & RISET DATA (LOOKER STUDIO REAL PROJECT + SINTA 3) */}
          <section
            id="proyek"
            className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#0D0E12] py-20 md:py-28"
          >
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
                <div>
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    Karya Pilihan
                  </p>
                  <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 [text-wrap:balance]">
                    Proyek Dashboard & Riset Data
                  </h2>
                </div>

                {/* Interactive Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter kategori proyek"
                  className="inline-flex items-center gap-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 p-1 self-start md:self-auto"
                >
                  {(
                    [
                      { id: 'all', label: 'Semua' },
                      { id: 'dashboard', label: 'Dashboard' },
                      { id: 'research', label: 'Riset Data' },
                    ] as Array<{ id: ProjectFilter; label: string }>
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={projectFilter === tab.id}
                      onClick={() => setProjectFilter(tab.id)}
                      className={`relative rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        projectFilter === tab.id
                          ? 'text-zinc-900 dark:text-zinc-50'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {projectFilter === tab.id && (
                        <motion.span
                          layoutId="project-filter-indicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                {/* Featured Real Project: Looker Studio Dashboard */}
                {showDashboard && (
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111318]"
                  >
                    <div className="flex flex-col gap-5 border-b border-zinc-200 dark:border-zinc-800 p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between">
                      <div className="max-w-2xl space-y-2">
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {DASHBOARD_PROJECT.platform}
                          <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
                            ·
                          </span>
                          {DASHBOARD_PROJECT.year}
                        </p>
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2.5">
                          <BarChart3 className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                          {DASHBOARD_PROJECT.title}
                        </h3>
                        <p className="text-sm md:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {DASHBOARD_PROJECT.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveModal('dashboard')}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Layar Penuh
                        </button>
                        <a
                          href={DASHBOARD_PROJECT.editUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-zinc-900 dark:bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
                        >
                          Buka di Looker Studio
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* Live Looker Studio Embed Frame */}
                    <div className="relative aspect-[16/9] min-h-[400px] md:min-h-[520px] w-full bg-zinc-100 dark:bg-zinc-950">
                      <iframe
                        title="Dashboard Pelaporan Looker Studio — Sulasmi Harahap"
                        src={DASHBOARD_PROJECT.embedUrl}
                        loading="lazy"
                        className="h-full w-full border-0"
                        allowFullScreen
                        sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-zinc-200 dark:border-zinc-800 px-6 py-4 text-xs text-zinc-500 dark:text-zinc-400">
                      <span>{DASHBOARD_PROJECT.tools}</span>
                      <span>
                        Pratinjau memerlukan akses publik Looker Studio. Jika blank, klik{' '}
                        <a
                          href={DASHBOARD_PROJECT.editUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          tautan asli laporan
                        </a>
                        .
                      </span>
                    </div>
                  </motion.article>
                )}

                {/* Secondary Bento Grid: Research Paper + CV Document */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {showResearch && (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className={`${
                        projectFilter === 'research' ? 'lg:col-span-12' : 'lg:col-span-8'
                      } flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111318] p-6 md:p-8`}
                    >
                      <div className="space-y-4">
                        <p className="text-xs text-blue-600 dark:text-blue-400">
                          {RESEARCH_PROJECT.venue}
                          <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{RESEARCH_PROJECT.year}</span>
                        </p>
                        <h3 className="font-display text-xl md:text-2xl font-semibold leading-snug tracking-tight text-zinc-900 dark:text-zinc-100 [text-wrap:balance]">
                          {RESEARCH_PROJECT.title}
                        </h3>
                        <p className="text-sm md:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-3xl">
                          {RESEARCH_PROJECT.summary}
                        </p>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-5">
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          {RESEARCH_PROJECT.tools}
                        </span>
                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveModal('research')}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            Lihat Detail Riset
                          </button>
                          <a
                            href={RESEARCH_PROJECT.journalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-zinc-900 dark:bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
                          >
                            Baca Jurnal
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  )}

                  {projectFilter === 'all' && (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111318] p-6 md:p-8"
                    >
                      <div className="space-y-3">
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Dokumen Resmi · PDF
                        </p>
                        <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                          <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                          Curriculum Vitae
                        </h3>
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          Versi lengkap CV dalam format PDF berisi riwayat kerja, pendidikan, sertifikasi, dan kontak resmi.
                        </p>
                      </div>

                      <div className="mt-8 flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveModal('cv')}
                          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                          Pratinjau CV
                        </button>
                        <a
                          href={PROFILE.cvUrl}
                          download="CV_Sulasmi_Harahap.pdf"
                          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 dark:bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:hover:bg-blue-500 transition-colors"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          Unduh CV (PDF)
                        </a>
                      </div>
                    </motion.article>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 4. PENDIDIKAN, SERTIFIKASI & BAHASA */}
          <section id="pendidikan" className="py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
                {/* Left: Education & Languages */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5 space-y-12"
                >
                  <div>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      Akademik
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                      Pendidikan
                    </h2>

                    <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800/80 pt-6 space-y-2">
                      <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                        {PROFILE.education.period}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                        {PROFILE.education.degree}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300">
                        {PROFILE.education.institution}
                      </p>
                      <p className="pt-1 font-mono text-sm tabular-nums text-blue-600 dark:text-blue-400">
                        IPK {PROFILE.education.gpa}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                      Bahasa
                    </h3>
                    <div className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
                      {LANGUAGES.map((lang) => (
                        <div key={lang.name} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-4">
                          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {lang.name}
                          </span>
                          <span className="text-sm text-zinc-600 dark:text-zinc-400">
                            {lang.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Right: Certifications */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7"
                >
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    Pengembangan Kompetensi
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    Sertifikasi
                  </h2>

                  <div className="mt-6 divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
                    {CERTIFICATIONS.map((cert, idx) => (
                      <div
                        key={cert.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-6"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                            0{idx + 1}.
                          </span>
                          <div>
                            <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                              {cert.title}
                            </h3>
                            <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                              {cert.issuer}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 pl-8 sm:pl-0 shrink-0">
                          {cert.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 5. KONTAK */}
          <ContactSection />
        </main>

        {/* Quiet Footer */}
        <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-8">
          <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 md:px-10 text-xs text-zinc-500 dark:text-zinc-400">
            <p>
              © 2026 {PROFILE.shortName}
              <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
                ·
              </span>
              {PROFILE.location}
            </p>

            <div className="flex items-center gap-6">
              <a href="#profil" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                Profil
              </a>
              <a href="#proyek" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                Proyek
              </a>
              <a
                href={PROFILE.cvUrl}
                download="CV_Sulasmi_Harahap.pdf"
                className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                Unduh CV
              </a>
            </div>
          </div>
        </footer>

        <DashboardModal activeModal={activeModal} onClose={() => setActiveModal(null)} />
      </div>
    </MotionConfig>
  );
}
