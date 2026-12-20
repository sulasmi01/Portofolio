import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

type Channel = 'whatsapp' | 'email';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<Channel>('whatsapp');

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const composedHref = useMemo(() => {
    const cleanName = senderName.trim() || 'Calon Rekan Kerja';
    const orgPart = senderOrg.trim() ? ` dari ${senderOrg.trim()}` : '';
    const bodyText =
      message.trim() ||
      `Halo Sulasmi, saya ${cleanName}${orgPart}. Saya tertarik untuk berdiskusi mengenai peluang kerja sama atau posisi di bidang administrasi dan pengolahan data.`;

    if (channel === 'whatsapp') {
      return `https://wa.me/6281262867577?text=${encodeURIComponent(bodyText)}`;
    }
    const subject = `Peluang Kolaborasi — ${cleanName}${orgPart}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  }, [channel, message, senderName, senderOrg]);

  return (
    <section
      id="kontak"
      className="border-t border-zinc-200 dark:border-zinc-800/80 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left column: Contact directory */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Hubungi Saya
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 [text-wrap:balance]">
                Mari berdiskusi tentang kebutuhan administrasi dan data Anda.
              </h2>
              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Terbuka untuk peluang kerja penuh waktu, paruh waktu, maupun proyek pengolahan data dan pelaporan spreadsheet/Looker Studio.
              </p>
            </div>

            <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
              {/* Email row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mt-0.5"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Salin alamat email"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Salin
                    </>
                  )}
                </button>
              </div>

              {/* Phone / WhatsApp row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Telepon / WhatsApp</p>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-mono text-sm tabular-nums font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mt-0.5"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                  aria-label="Salin nomor WhatsApp"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Salin
                    </>
                  )}
                </button>
              </div>

              {/* Location row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Lokasi</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Direct message composer */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111318] p-6 md:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    Kirim Pesan Cepat
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Tulis pesan singkat lalu lanjutkan langsung via WhatsApp atau Email.
                  </p>
                </div>

                {/* Channel segmented control */}
                <div
                  role="group"
                  aria-label="Pilih saluran pengiriman pesan"
                  className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 p-1 shrink-0 self-start sm:self-auto"
                >
                  <button
                    type="button"
                    onClick={() => setChannel('whatsapp')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      channel === 'whatsapp'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('email')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      channel === 'email'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    Email
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Nama Anda
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Perusahaan / Instansi (Opsional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="Contoh: PT Maju Bersama"
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan posisi, kebutuhan laporan, atau waktu diskusi yang Anda inginkan..."
                  className="w-full resize-none rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {channel === 'whatsapp'
                    ? 'Akan membuka percakapan WhatsApp ke nomor 081 262867577.'
                    : `Akan membuka aplikasi email Anda menuju ${PROFILE.email}.`}
                </p>
                <a
                  href={composedHref}
                  target={channel === 'whatsapp' ? '_blank' : undefined}
                  rel={channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-zinc-900 dark:bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                >
                  {channel === 'whatsapp' ? (
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  )}
                  {channel === 'whatsapp' ? 'Lanjutkan ke WhatsApp' : 'Kirim via Email'}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
