import { BadgeCheck, ExternalLink, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { CERTIFICATIONS, type CertificationEntry } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface CertificationsProps {
  onUnconfiguredLink: (label: string, hint: string) => void;
}

export function Certifications({ onUnconfiguredLink }: CertificationsProps) {
  const handleMissingCredential = (cert: CertificationEntry) => {
    onUnconfiguredLink(
      cert.isPlaceholder
        ? 'Add New Certification'
        : `${cert.issuer} · ${cert.title}`,
      cert.isPlaceholder
        ? 'Edit CERTIFICATIONS in src/data/portfolio.ts to add your next certificate title, issuer, summary, and credential URL.'
        : 'Add your verified certificate URL in src/data/portfolio.ts (credentialUrl field) to open the live credential from this button.'
    );
  };

  return (
    <section id="certifications" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          index="06 · Certifications"
          title="Foundations strengthened through structured learning."
          description="Verified coursework and masterclasses, with editable slots ready for future credentials."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`rounded-3xl overflow-hidden flex flex-col ${
                cert.isPlaceholder
                  ? 'border border-dashed border-[#1d1714]/20 bg-[#fffaf4] hover:border-[#c44a22]/40 transition-colors'
                  : 'editorial-card hover:-translate-y-1'
              }`}
            >
              {/* Crafted Certificate Thumbnail Header */}
              <div
                className={`h-36 p-6 flex flex-col justify-between ${
                  cert.isPlaceholder
                    ? 'bg-[#f6ede3]'
                    : idx === 0
                      ? 'bg-gradient-to-br from-[#fbe6d4] to-[#f4d4b9]'
                      : 'bg-gradient-to-br from-[#201916] to-[#342620] text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-lg font-bold tracking-tight ${
                      idx === 1 && !cert.isPlaceholder
                        ? 'text-[#fbe8d8]'
                        : 'text-[#c44a22]'
                    }`}
                  >
                    {cert.accentMark}
                  </span>
                  {cert.isPlaceholder ? (
                    <PlusCircle
                      className="w-5 h-5 text-[#7a685b]"
                      aria-hidden="true"
                    />
                  ) : (
                    <BadgeCheck
                      className={`w-5 h-5 ${
                        idx === 1 ? 'text-[#f29f75]' : 'text-[#c44a22]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p
                  className={`font-mono text-[11px] tracking-wide ${
                    idx === 1 && !cert.isPlaceholder
                      ? 'text-[#e0cec0]'
                      : 'text-[#6b5648]'
                  }`}
                >
                  {cert.isPlaceholder ? 'Editable Certificate Slot' : 'Certificate of Completion'}
                </p>
              </div>

              {/* Details Body */}
              <div className="p-6 flex flex-col flex-1">
                <p className="font-mono text-xs text-[#b5421c] mb-1.5">
                  {cert.issuer}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#1d1714] leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#5b4e45] leading-relaxed flex-1">
                  {cert.description}
                </p>

                <div className="mt-6 pt-4 border-t border-[#1d1714]/8">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#c44a22] hover:text-[#a63a17] transition-colors"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleMissingCredential(cert)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#c44a22] hover:text-[#a63a17] transition-colors cursor-pointer"
                    >
                      <span>
                        {cert.isPlaceholder
                          ? 'Configure Slot'
                          : 'View Credential'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
