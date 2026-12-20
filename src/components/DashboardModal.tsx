import { useEffect } from 'react';
import { X, ExternalLink, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DASHBOARD_PROJECT, PROFILE, RESEARCH_PROJECT } from '../data/portfolio';

export type ModalContent = 'dashboard' | 'research' | 'cv' | null;

interface DashboardModalProps {
  activeModal: ModalContent;
  onClose: () => void;
}

export function DashboardModal({ activeModal, onClose }: DashboardModalProps) {
  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeModal, onClose]);

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 md:p-8 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111318] text-zinc-900 dark:text-zinc-100"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 px-6 py-4">
              <div className="min-w-0">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {activeModal === 'dashboard' && `${DASHBOARD_PROJECT.platform} · ${DASHBOARD_PROJECT.year}`}
                  {activeModal === 'research' && RESEARCH_PROJECT.venue}
                  {activeModal === 'cv' && `Dokumen CV · ${PROFILE.fullName}`}
                </p>
                <h3 className="truncate font-display text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {activeModal === 'dashboard' && DASHBOARD_PROJECT.title}
                  {activeModal === 'research' && 'Detail Publikasi Ilmiah'}
                  {activeModal === 'cv' && 'Pratinjau Curriculum Vitae'}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activeModal === 'dashboard' && (
                  <a
                    href={DASHBOARD_PROJECT.editUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Buka di Looker Studio
                  </a>
                )}
                {activeModal === 'research' && (
                  <a
                    href={RESEARCH_PROJECT.journalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Baca Jurnal
                  </a>
                )}
                {activeModal === 'cv' && (
                  <a
                    href={PROFILE.cvUrl}
                    download="CV_Sulasmi_Harahap.pdf"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Unduh PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup jendela"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto">
              {activeModal === 'dashboard' && (
                <div className="flex flex-col">
                  <div className="relative aspect-[16/9] min-h-[420px] w-full bg-zinc-100 dark:bg-zinc-950">
                    <iframe
                      title="Dashboard Looker Studio Sulasmi Harahap"
                      src={DASHBOARD_PROJECT.embedUrl}
                      className="h-full w-full border-0"
                      allowFullScreen
                      sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 px-6 py-4 text-xs text-zinc-600 dark:text-zinc-400">
                    <p>
                      Jika dashboard tidak tampil karena pengaturan akses atau login Google, silakan buka langsung melalui tautan resmi Looker Studio.
                    </p>
                    <a
                      href={DASHBOARD_PROJECT.editUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Buka tautan laporan
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {activeModal === 'research' && (
                <div className="p-6 md:p-8 space-y-6">
                  <div>
                    <p className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
                      {RESEARCH_PROJECT.venue} · {RESEARCH_PROJECT.year}
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 [text-wrap:balance]">
                      {RESEARCH_PROJECT.title}
                    </h4>
                  </div>

                  <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-3xl">
                    {RESEARCH_PROJECT.summary}
                  </p>

                  <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
                    <h5 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                      Pendekatan & Tahapan Riset
                    </h5>
                    <ul className="space-y-3">
                      {RESEARCH_PROJECT.methodology.map((step, i) => (
                        <li
                          key={step}
                          className="flex gap-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                        >
                          <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500 pt-1 shrink-0">
                            0{i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-zinc-200 dark:border-zinc-800 pt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{RESEARCH_PROJECT.tools}</span>
                    <a
                      href={RESEARCH_PROJECT.journalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Buka halaman jurnal
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {activeModal === 'cv' && (
                <div className="flex flex-col">
                  <div className="h-[68vh] min-h-[420px] w-full bg-zinc-100 dark:bg-zinc-950">
                    <iframe
                      title="CV Sulasmi Harahap PDF"
                      src={PROFILE.cvUrl}
                      className="h-full w-full border-0"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 px-6 py-4 text-xs text-zinc-600 dark:text-zinc-400">
                    <p>
                      Jika pratinjau PDF tidak muncul di perangkat Anda, gunakan tombol unduh untuk membuka dokumen lengkap.
                    </p>
                    <a
                      href={PROFILE.cvUrl}
                      download="CV_Sulasmi_Harahap.pdf"
                      className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Unduh CV (PDF)
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
