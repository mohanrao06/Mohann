import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { profile } from '@data/profile.js';
import Section from '@components/ui/Section.jsx';
import Button from '@components/ui/Button.jsx';

export default function Resume() {
  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title="Want a copy?"
      subtitle="A one-page snapshot of education, experience, and projects."
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <div className="rounded-lg border border-border bg-bg-card p-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-accent/10 text-accent">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-text">Resume.pdf</h3>
                <p className="text-xs text-text-muted">Updated {new Date().toLocaleDateString('en', { month: 'short', year: 'numeric' })}</p>
              </div>
            </div>
            <p className="text-sm text-text-muted">
              Includes my education, technical skills, selected projects, and contact details.
              Drop me a line if you&apos;d like a tailored version.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="md"
                icon={Download}
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = profile.resumeUrl;
                  a.download = 'Gedala-Mohan-Rao-Resume.pdf';
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                }}
              >
                Download Resume
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => window.open(profile.resumeUrl, '_blank')}
                iconRight={Download}
              >
                Open in new tab
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative w-full h-[900px] overflow-hidden rounded-lg border border-border bg-bg-subtle shadow-elevated">
            <iframe 
              src={profile.resumeUrl} 
              className="w-full h-full"
              title="Resume Preview"
            />
            <div
              className="pointer-events-none absolute bottom-2 right-2 rounded-md border border-border bg-bg-card px-2 py-1"
              aria-hidden="true"
            >
              <span className="text-xs font-medium text-text-muted">
                Preview
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
