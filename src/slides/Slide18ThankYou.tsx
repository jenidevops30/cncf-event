import { motion } from 'framer-motion';
import { Container } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const LINKEDIN_URL = 'https://www.linkedin.com/in/jeni-patel-devops-engg';

export function Slide18ThankYou() {
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col items-center justify-center px-8 pb-16 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 max-w-3xl flex flex-col items-center"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-sm font-medium text-cyan-300">
          <span>CNCF Community Session · Cloud-Native Engineering</span>
        </div>

        <h1 className="font-display text-5xl font-semibold tracking-tight text-slate-50 sm:text-6xl lg:text-7xl">
          Thank You
        </h1>

        <p className="mt-4 text-xl text-slate-300">
          Presented by <strong className="font-semibold text-white">Jeni Patel</strong> · CNCF
          Community Session hosted by{' '}
          <strong className="font-semibold text-sky-300">VideoSDK</strong>
        </p>

        <div className="mt-7 glass-panel flex flex-col items-center rounded-2xl p-5">
          <div className="mb-2.5 text-xs font-medium text-sky-300">
            Scan to Connect on LinkedIn
          </div>
          <div className="rounded-xl bg-white p-2.5">
            <QRCodeSVG value={LINKEDIN_URL} size={136} level="M" />
          </div>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 font-mono text-xs text-slate-400 hover:text-sky-300 transition-colors"
          >
          </a>
        </div>
      </motion.div>
    </div>
  );
}
