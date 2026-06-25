import React from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Mail,
  MapPin,
  Menu,
  MonitorCog,
  Moon,
  Palette,
  Rocket,
  Sparkles,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import './styles.css';

// Dark mode context
const DarkModeContext = React.createContext();

function useDarkMode() {
  const context = React.useContext(DarkModeContext);
  if (!context) {
    throw new Error('useDarkMode must be used within DarkModeProvider');
  }
  return context;
}

function DarkModeProvider({ children }) {
  const [isDark, setIsDark] = React.useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <DarkModeContext.Provider value={{ isDark, setIsDark }}>
      {children}
    </DarkModeContext.Provider>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.09 } },
};

const navItems = [
  { label: 'Expertise', href: '#expertise' },
  { label: 'Platforms', href: '#platforms' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const stats = [
  ['120+', 'Projects Delivered'],
  ['50+', 'Clients'],
  ['99.98%', 'Uptime'],
  ['5+', 'Years Experience'],
];

const services = [
  {
    icon: MonitorCog,
    title: 'Custom Software',
    text: 'Scalable, enterprise-grade systems built with modern stacks to power your unique business logic.',
    signal: 'Architecture first',
  },
  {
    icon: BrainCircuit,
    title: 'AI Automation',
    text: 'Intelligent systems that reduce manual workload and optimize operations using LLMs and computer vision.',
    signal: 'Human-in-loop AI',
  },
  {
    icon: Palette,
    title: 'Digital Studio',
    text: 'High-impact social campaigns, modern identity systems, and refined digital growth experiences.',
    signal: 'Brand to launch',
  },
  {
    icon: Rocket,
    title: 'Product Engineering',
    text: 'From MVP to global scale, we manage the full lifecycle of proprietary digital products.',
    signal: 'Ship, learn, scale',
  },
];

const platforms = [
  {
    name: 'BAYN Auth',
    text: 'A centralized identity management platform for secure authentication across multi-tenant apps.',
    tags: ['Multi-tenant support', 'OAuth2 & JWT', 'Premium UI components'],
    metric: '18ms token validation',
    accent: 'from-blue to-bayn',
  },
  {
    name: 'Echo AI',
    text: 'A proprietary customer service automation engine that understands and resolves user queries in seconds.',
    tags: ['24/7 availability', 'Multilingual support', 'CRM integration'],
    metric: '82% automated resolution',
    accent: 'from-gold to-bayn',
  },
];

const projects = [
  {
    type: 'Custom Web App',
    name: 'Nexus E-Commerce',
    challenge: 'A luxury marketplace needed faster checkout, inventory sync, and a refined experience at global scale.',
    solution: 'Built a composable commerce platform with event-driven services and a precision storefront.',
    result: '42% faster checkout and 99.99% catalog availability during peak launches.',
    stack: ['React', 'Node', 'Postgres', 'Stripe'],
  },
  {
    type: 'AI Automation',
    name: 'Titan Logistics',
    challenge: 'A European transport team needed to reduce route planning friction across fragmented dispatch data.',
    solution: 'Deployed an AI-assisted optimization layer with live telemetry and operator approval flows.',
    result: '31% fewer manual planning hours and measurable fuel savings across active routes.',
    stack: ['LLM Ops', 'Python', 'Maps API', 'Kafka'],
  },
];

function BaynLogo({ size = 32, className = '' }) {
  return (
    <span className={`bayn-logo-icon ${className}`} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="baynLogoBg" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563eb" />
            <stop offset="1" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="baynLogoLetter" x1="10" y1="8" x2="22" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#dbeafe" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill="url(#baynLogoBg)" />
        <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="7.25" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
        <path
          d="M10 8.5H15.2C17.9 8.5 19.8 10.1 19.8 12.4C19.8 14.1 18.7 15.3 17.1 15.8C18.9 16.2 20.3 17.8 20.3 20.1C20.3 23.2 17.7 25.5 14.5 25.5H10V8.5ZM13.1 11.4V14.2H15C16.1 14.2 16.8 13.5 16.8 12.7C16.8 11.9 16.1 11.4 15 11.4H13.1ZM13.1 17.1V22.6H15.1C16.7 22.6 17.8 21.5 17.8 19.9C17.8 18.2 16.7 17.1 15.1 17.1H13.1Z"
          fill="url(#baynLogoLetter)"
        />
      </svg>
    </span>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-ink dark:text-slate-100 transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Platforms />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const { isDark, setIsDark } = useDarkMode();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/90 dark:bg-slate-950/90 border-b border-slate-200/40 dark:border-slate-800/40 transition duration-300">
      <nav className="flex h-16 w-full items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.a 
          whileHover={{ scale: 1.03 }}
          href="#home" 
          className="flex shrink-0 items-center gap-3" 
          aria-label="BAYN home"
        >
          <BaynLogo size={34} />
          <span className="text-xl font-black tracking-tight text-ink dark:text-slate-100">BAYN</span>
        </motion.a>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="hidden md:inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold btn-header-cta"
          >
            Get a Quote
            <ArrowRight size={15} />
          </motion.a>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsDark(!isDark)}
            className="hidden sm:grid h-9 w-9 place-items-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </div>
      </nav>
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200/40 dark:border-slate-800/40 bg-white/95 dark:bg-slate-950/95 px-5 py-4">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                {item.label}
              </a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              whileTap={{ scale: 0.98 }}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold btn-header-cta md:hidden"
            >
              Get a Quote
              <ArrowRight size={15} />
            </motion.a>
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              className="mt-2 flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition sm:hidden"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const sectionRef = React.useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 22 });
  const glowX = useTransform(springX, [-0.5, 0.5], [-28, 28]);
  const glowY = useTransform(springY, [-0.5, 0.5], [-20, 20]);
  const visualX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const visualY = useTransform(springY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (event) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-16 overflow-hidden flex items-center"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 hero-gradient-bg" />
        <motion.div
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue/10 blur-3xl dark:bg-blue-500/10"
        />
        <motion.div
          animate={{ opacity: [0.25, 0.45, 0.25], scale: [1.05, 1, 1.05] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
        />
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="absolute top-1/3 right-[18%] h-56 w-56 rounded-full bg-blue/8 blur-3xl dark:bg-blue-400/10 pointer-events-none"
        />
      </div>

      <div className="mx-auto max-w-[1440px] w-full px-5 py-16 sm:px-8 lg:px-10 lg:py-24 relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl lg:max-w-none lg:pr-4"
          >
            <motion.p
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue/15 bg-blue/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-300"
            >
              <Sparkles size={14} />
             Digital Engineering Laboratory
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-[clamp(2.75rem,5.5vw,4.75rem)] font-black leading-[1.05] tracking-[-0.03em] mb-7 text-ink dark:text-slate-100"
            >
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Building the <span className="text-blue dark:text-blue-400">Logic</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="block mt-1"
              >
                Behind <span className="text-accent-gradient">Growth</span>
              </motion.span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl leading-8 sm:leading-9 text-muted dark:text-slate-400 mb-10 max-w-xl"
            >
              High-precision development meets strategic AI automation.
              We engineer the digital systems that power market leaders.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center gap-3 rounded-xl px-8 py-4 text-base sm:text-lg font-semibold btn-primary shadow-[0_14px_40px_rgba(37,99,235,0.28)]"
              >
                Initiate Project <ArrowRight size={16} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.98 }}
                href="#platforms"
                className="inline-flex items-center justify-center rounded-xl px-8 py-4 text-base sm:text-lg font-semibold btn-secondary"
              >
                View Systems
              </motion.a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 lg:hidden rounded-2xl border border-slate-200/70 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-5 shadow-lg"
            >
              <div className="grid grid-cols-3 gap-4">
                {[
                  ['Throughput', '94.8%'],
                  ['Latency', '12ms'],
                  ['Sync', '102GB/s'],
                ].map(([label, value]) => (
                  <div key={label} className="text-center">
                    <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-1">{label}</div>
                    <div className="text-lg font-black text-blue dark:text-blue-400">{value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <HeroVisualPanel visualX={visualX} visualY={visualY} />
        </div>
      </div>
    </section>
  );
}

const heroBadges = [
  { icon: BrainCircuit, label: 'AI Systems', value: 'Live' },
  { icon: Zap, label: 'Sync Rate', value: '102.4 GB/s' },
  { icon: MonitorCog, label: 'Uptime', value: '99.98%' },
];

const heroActivity = [
  'Initializing Core.v4.2',
  'Syncing data nodes...',
  'Optimization pulse: 98%',
  'Secure handshake established',
];

function HeroVisualPanel({ visualX, visualY }) {
  return (
    <motion.div
      style={{ x: visualX, y: visualY }}
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative hidden lg:block min-h-[560px]"
    >
      <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-40 dark:opacity-30" aria-hidden="true">
        <motion.line x1="12%" y1="18%" x2="48%" y2="32%" stroke="rgba(37,99,235,0.35)" strokeWidth="1" strokeDasharray="4 6"
          animate={{ strokeDashoffset: [0, -20] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />
        <motion.line x1="52%" y1="72%" x2="88%" y2="58%" stroke="rgba(212,160,23,0.35)" strokeWidth="1" strokeDasharray="4 6"
          animate={{ strokeDashoffset: [0, 20] }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }} />
        <motion.circle cx="48%" cy="32%" r="4" fill="rgba(37,99,235,0.5)" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2.5, repeat: Infinity }} />
        <motion.circle cx="88%" cy="58%" r="4" fill="rgba(212,160,23,0.55)" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} />
      </svg>

      {heroBadges.map((badge, index) => (
        <motion.div
          key={badge.label}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
          className={`absolute z-20 flex items-center gap-3 rounded-xl border border-slate-200/70 dark:border-slate-700/70 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl px-4 py-3 shadow-lg ${
            index === 0 ? 'top-6 right-4' : index === 1 ? 'top-[38%] -left-2' : 'bottom-16 right-8'
          }`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue/10 text-blue dark:bg-blue-500/15 dark:text-blue-300">
            <badge.icon size={18} />
          </span>
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{badge.label}</span>
            <strong className="text-sm font-black text-ink dark:text-slate-100">{badge.value}</strong>
          </span>
        </motion.div>
      ))}

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-6 top-[18%] rounded-2xl border border-slate-200/70 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">system_v4.2.0.core</span>
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Live
          </motion.span>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          {[
            ['Throughput', '94.8%'],
            ['Latency', '12ms'],
            ['Sync', '102.4GB/s'],
          ].map(([label, value]) => (
            <div key={label}>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-1">{label}</div>
              <motion.div
                animate={{ opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="text-xl font-black text-blue dark:text-blue-400"
              >
                {value}
              </motion.div>
            </div>
          ))}
        </div>
        <div className="h-2 rounded-full bg-slate-200/80 dark:bg-slate-700/80 overflow-hidden mb-4">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-blue via-blue/80 to-gold/80"
            initial={{ width: 0 }}
            animate={{ width: '76%' }}
            transition={{ duration: 1.4, delay: 0.6, ease: 'easeOut' }}
          />
        </div>
        <div className="border-t border-slate-200/50 dark:border-slate-700/50 pt-4 font-mono text-xs text-slate-500 dark:text-slate-400 space-y-1">
          <div>~ BUILDING_FUTURE_ARCHITECTURE...</div>
          <div># ANALYZING_TRAFFIC...</div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute inset-x-10 bottom-6 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 bg-gradient-to-br from-ink to-slate-900 p-5 text-slate-300 shadow-2xl"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Activity Monitor</span>
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-300"
          >
            Streaming
          </motion.span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          {heroActivity.map((line, index) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.15, duration: 0.5 }}
            >
              <span className="text-slate-500">[{String(index + 1).padStart(2, '0')}]</span>{' '}
              <span className="text-blue-300/80">LOG:</span> {line}
            </motion.p>
          ))}
        </div>
      </motion.div>

      <motion.div
        animate={{ opacity: [0.15, 0.3, 0.15], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-blue/10 blur-3xl pointer-events-none"
      />
    </motion.div>
  );
}

function Stats() {
  return (
    <section className="border-y border-slate-200/60 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-900/50 transition duration-300">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(([value, label], idx) => (
            <motion.div 
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-gradient mb-2">{value}</div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-muted dark:text-slate-400">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <Section id="expertise" eyebrow="Engineering Expertise" title={<>Structured systems for <span>complex growth.</span></>} text="Scalable, secure, performance-focused solutions across software, automation, brand systems, and product engineering.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => <ServiceCard key={service.title} {...service} />)}
      </div>
    </Section>
  );
}

function ServiceCard({ icon: Icon, title, text, signal }) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.article 
      variants={fadeUp} 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, amount: 0.35 }} 
      whileHover={{ y: -12 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group card-premium p-8 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue/10 to-gold/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition duration-500 -mr-16 -mt-16" />
      
      <div className="relative z-10">
        <div className="mb-12 flex items-center justify-between">
          <motion.div
            animate={{ scale: isHovered ? 1.15 : 1, rotate: isHovered ? 6 : 0 }}
            transition={{ duration: 0.4 }}
            className="grid h-16 w-16 place-items-center rounded-xl bg-gradient-to-br from-blue/15 to-blue/5 text-blue border border-blue/20 group-hover:border-blue/50 transition duration-300"
          >
            <Icon size={28} strokeWidth={1.5} />
          </motion.div>
          <motion.span 
            animate={{ x: isHovered ? 4 : 0 }}
            className="rounded-full border border-blue/30 bg-blue/8 px-4 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-blue group-hover:border-blue/50 group-hover:bg-blue/12 transition duration-300"
          >
            {signal}
          </motion.span>
        </div>
        
        <h3 className="text-2xl font-black tracking-tight mb-4 text-gradient">{title}</h3>
        <p className="leading-8 text-muted group-hover:text-slate-700 transition duration-300 mb-6">{text}</p>
        
        <motion.a 
          href="#contact" 
          animate={{ x: isHovered ? 8 : 0 }}
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-blue hover:gap-4 transition duration-300"
        >
          Get Started <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
        </motion.a>
      </div>

      {/* Gradient border effect */}
      <motion.div
        animate={{ opacity: isHovered ? 0.4 : 0 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.5), rgba(212, 160, 23, 0.5))',
          padding: '1.5px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
    </motion.article>
  );
}

function Platforms() {
  return (
    <Section id="platforms" eyebrow="Proprietary Platforms" title={<>In-house products with <span>production gravity.</span></>} text="Software builds that power secure, high-performance business operations.">
      <div className="grid gap-6 lg:grid-cols-2">
        {platforms.map((platform) => <PlatformCard key={platform.name} {...platform} />)}
      </div>
    </Section>
  );
}

function PlatformCard({ name, text, tags, metric, accent }) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.article 
      variants={fadeUp} 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -12 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="grid h-full gap-8 card-premium p-6 md:grid-cols-[0.8fr_1fr] md:p-10 overflow-hidden group"
    >
      <motion.div 
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.4 }}
        className={`relative min-h-64 overflow-hidden rounded-2xl bg-gradient-to-br ${accent} p-5 shadow-lg group-hover:shadow-2xl transition duration-300`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.6),transparent_24%),radial-gradient(circle_at_72%_70%,rgba(15,23,42,0.35),transparent_28%)]" />
        <div className="relative rounded-lg border border-white/20 bg-white/12 p-4 backdrop-blur-sm">
          <div className="mb-8 flex gap-2">
            <span className="dot bg-white/80" />
            <span className="dot bg-white/60" />
            <span className="dot bg-white/40" />
          </div>
          <div className="space-y-3">
            <motion.span animate={{ width: isHovered ? '90%' : '80%' }} className="block h-3 w-5/6 rounded bg-white/60" />
            <motion.span animate={{ width: isHovered ? '70%' : '65%' }} className="block h-3 w-2/3 rounded bg-white/40" />
            <motion.span animate={{ height: isHovered ? '100px' : '80px' }} className="block rounded bg-white/20" />
          </div>
        </div>
      </motion.div>

      <div className="flex h-full flex-col justify-center">
        <motion.div 
          animate={{ scale: isHovered ? 1.05 : 1 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-blue/8 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-bayn border border-bayn/30 group-hover:border-bayn/60 transition duration-300"
        >
          <CheckCircle2 size={16} />
          Live System
        </motion.div>
        
        <h3 className="text-4xl font-black tracking-tight mb-4 text-gradient">{name}</h3>
        <p className="max-w-xl text-lg leading-8 text-muted group-hover:text-slate-700 transition duration-300 mb-6">{text}</p>
        
        <div className="mb-6 flex flex-wrap gap-3">
          {tags.map((tag) => (
            <motion.span 
              key={tag}
              whileHover={{ scale: 1.05, y: -2 }}
              className="rounded-lg border border-blue/20 bg-blue/5 hover:bg-blue/12 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-blue transition duration-300 cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </div>
        
        <motion.div 
          animate={{ scale: isHovered ? 1.02 : 1 }}
          className="flex items-center justify-between rounded-xl border border-blue/20 bg-blue/5 hover:bg-blue/10 p-5 transition duration-300"
        >
          <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-muted">Performance</span>
          <strong className="text-blue font-black text-lg">{metric}</strong>
        </motion.div>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="mt-auto pt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue/25 bg-gradient-to-r from-blue/5 via-white to-blue/5 px-6 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-blue shadow-[0_8px_24px_rgba(37,99,235,0.1)] transition duration-300 hover:border-blue/45 hover:shadow-[0_14px_36px_rgba(37,99,235,0.2)] dark:border-blue-400/25 dark:from-blue-500/10 dark:via-slate-900 dark:to-blue-500/10 dark:text-blue-300 dark:hover:border-blue-400/45 dark:hover:shadow-[0_14px_36px_rgba(59,130,246,0.25)]"
        >
          CONSOLE ACCESS
          <ArrowRight size={14} />
        </motion.a>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Project Logs" title={<>Deployments with <span>measurable outcomes.</span></>} text="Case studies of engineering deployments and digital transformations.">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => <ProjectCard key={project.name} {...project} />)}
      </div>
    </Section>
  );
}

function ProjectCard({ type, name, challenge, solution, result, stack }) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.article 
      variants={fadeUp} 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, amount: 0.25 }} 
      whileHover={{ y: -12 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group overflow-hidden card-premium"
    >
      <motion.div 
        animate={{ scale: isHovered ? 1.08 : 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-80 overflow-hidden bg-gradient-to-br from-secondary to-bayn"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(37,99,235,0.95),rgba(15,23,42,0.92)_45%,rgba(212,160,23,0.72)),repeating-linear-gradient(0deg,transparent_0_18px,rgba(255,255,255,0.08)_19px_20px)]" />
        
        <motion.div 
          animate={{ opacity: isHovered ? 0.3 : 0 }}
          className="absolute inset-0 bg-blue"
        />
        
        <div className="relative p-8 font-mono text-sm h-full flex flex-col justify-between">
          <div className="text-blue/70 group-hover:text-blue/90 transition duration-300">
            {['const deployment = createSystem({', '  uptime: "99.99%",', '  latency: "sub-100ms",', '  automation: true', '});'].map((line) => <p key={line}>{line}</p>)}
          </div>
          
          <motion.div 
            animate={{ y: isHovered ? -8 : 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-blue/20 border border-blue/50 px-4 py-2 w-fit"
          >
            <Sparkles size={14} className="text-blue animate-pulse" />
            <span className="text-xs font-black text-blue uppercase">Live Deployment</span>
          </motion.div>
        </div>
      </motion.div>

      <div className="p-8 md:p-10">
        <motion.p 
          animate={{ color: isHovered ? '#2563eb' : '#64748b' }}
          className="text-xs font-black uppercase tracking-[0.2em] transition duration-300"
        >
          {type}
        </motion.p>
        
        <h3 className="mt-5 text-3xl font-black tracking-tight text-gradient">{name}</h3>
        
        <div className="mt-7 grid gap-5 text-sm leading-7 text-muted">
          <p className="flex gap-3 items-start">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue/10 text-blue flex-shrink-0 mt-0.5 font-black text-xs">→</span>
            <span><strong className="text-ink font-black">Challenge:</strong> {challenge}</span>
          </p>
          <p className="flex gap-3 items-start">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue/10 text-blue flex-shrink-0 mt-0.5 font-black text-xs">✓</span>
            <span><strong className="text-ink font-black">Solution:</strong> {solution}</span>
          </p>
          <p className="flex gap-3 items-start">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue/10 text-blue flex-shrink-0 mt-0.5 font-black text-xs">★</span>
            <span><strong className="text-ink font-black">Result:</strong> {result}</span>
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {stack.map((item) => (
            <motion.span 
              key={item}
              whileHover={{ scale: 1.08, y: -3 }}
              className="rounded-lg bg-blue/8 hover:bg-blue/15 px-4 py-2 text-xs font-black text-blue border border-blue/20 hover:border-blue/40 transition duration-300 cursor-default"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10">
      <div className="grid overflow-hidden rounded-3xl bg-gradient-to-br from-bayn to-blue-700 text-white shadow-premium hover:shadow-hover transition duration-300 lg:grid-cols-[0.9fr_1fr] relative">
        {/* Animated background elements */}
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl"
        />

        <div className="relative p-8 md:p-14 z-10">
          <div className="absolute inset-0 opacity-5 [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="relative">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mb-6 text-sm font-black uppercase tracking-[0.2em] text-white/60"
            >
              Strategic Consultation
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[clamp(2.8rem,7vw,5.8rem)] font-black leading-none tracking-tight"
            >
              Let&apos;s Build the <span className="text-white/40">Next Phase.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 max-w-lg text-xl leading-8 text-white/70"
            >
              Schedule a technical consultation to explore how our engineering studio can accelerate your business.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-12 grid gap-6"
            >
              <Info icon={Mail} label="Email us" value="hello@bayn.tech" />
              <Info icon={MapPin} label="Our studio" value="Silicon Valley, Digital Park" />
              <Info icon={Zap} label="Availability" value="Accepting 3 new builds this quarter" />
            </motion.div>
          </div>
        </div>

        <motion.form 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="m-5 rounded-2xl bg-white/95 backdrop-blur-2xl p-6 text-ink shadow-2xl md:m-8 md:p-10 relative z-10 border border-white/20"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue/10 to-gold/10 rounded-full blur-2xl -mr-16 -mt-16" />
          
          <div className="grid gap-6 relative z-10">
            <label className="block">
              <span className="label">Full Name</span>
              <input type="text" className="input" placeholder="John Doe" />
            </label>
            <label className="block">
              <span className="label">Email Address</span>
              <input type="email" className="input" placeholder="john@company.com" />
            </label>
            <label className="block">
              <span className="label">System Interest</span>
              <select className="input">
                <option>Software Engineering</option>
                <option>AI Automation</option>
                <option>Digital Studio</option>
                <option>Product Engineering</option>
              </select>
            </label>
            <label className="block">
              <span className="label">Technical Notes</span>
              <textarea className="input min-h-36 resize-none" placeholder="Tell us about your technical requirements..." />
            </label>
            <motion.button 
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 inline-flex items-center justify-center gap-3 rounded-lg btn-primary w-full"
            >
              Submit Requirements <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ x: 8 }}
      className="flex items-center gap-5 group cursor-default"
    >
      <motion.span 
        whileHover={{ scale: 1.15, rotate: 5 }}
        className="grid h-16 w-16 place-items-center rounded-xl bg-white/15 border border-white/20 group-hover:bg-white/20 group-hover:border-white/40 transition duration-300"
      >
        <Icon size={24} className="text-white" />
      </motion.span>
      <span>
        <motion.span 
          className="block text-xs font-black uppercase tracking-[0.18em] text-white/50 group-hover:text-white/70 transition duration-300"
        >
          {label}
        </motion.span>
        <strong className="mt-2 block text-lg font-black text-white group-hover:text-gold transition duration-300">{value}</strong>
      </span>
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200/60 dark:border-slate-700/60 bg-gradient-to-b from-white dark:from-slate-950 to-slate-50 dark:to-slate-900 transition duration-300">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-16 sm:px-8 md:grid-cols-[1.6fr_1.2fr_1.2fr_1.2fr] lg:px-10 relative">
        {/* Decorative element */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-blue/20 dark:via-blue-400/20 to-transparent" />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <motion.span 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-bayn to-blue-700 text-sm font-black text-white shadow-lg"
            >
              B
            </motion.span>
            <span className="text-2xl font-black text-ink dark:text-slate-100">BAYN</span>
          </div>
          <p className="max-w-sm leading-8 text-muted dark:text-slate-400">High-precision digital engineering studio specializing in enterprise software, AI automation, and product systems.</p>
        </motion.div>

        <FooterColumn title="Expertise" links={[
          { label: 'Software Dev', href: '#expertise' },
          { label: 'AI Systems', href: '#expertise' },
          { label: 'Automation', href: '#expertise' },
          { label: 'Digital Studio', href: '#expertise' },
        ]} />
        <FooterColumn title="Platforms" links={[
          { label: 'BAYN Auth', href: '#platforms' },
          { label: 'Echo AI', href: '#platforms' },
          { label: 'Project Logs', href: '#projects' },
        ]} />
        <FooterColumn title="Connect" links={[
          { label: 'hello@bayn.tech', href: 'mailto:hello@bayn.tech' },
          { label: 'Portfolio', href: '#projects' },
          { label: 'Contact', href: '#contact' },
        ]} />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mx-auto flex max-w-[1440px] flex-col gap-4 border-t border-slate-200/60 dark:border-slate-700/60 px-5 py-8 text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10 transition duration-300"
      >
        <span>© 2026 BAYN Digital Studio. All rights reserved.</span>
        <span className="text-slate-400 dark:text-slate-500 hover:text-blue dark:hover:text-blue-400 transition">Crafted with precision. Deployed with confidence.</span>
      </motion.div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-black uppercase tracking-[0.16em] text-ink dark:text-slate-100">{title}</h3>
      <div className="grid gap-3 text-muted dark:text-slate-400">
        {links.map((link) => (
          <a 
            key={link.label} 
            href={link.href} 
            className="transition duration-300 hover:text-blue dark:hover:text-blue-400 hover:translate-x-1"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function Section({ id, eyebrow, title, text, children, centered = false }) {
  return (
    <section id={id} className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10 relative">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue/5 dark:bg-blue-600/8 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-20 right-5 w-80 h-80 bg-gold/5 dark:bg-gold/8 rounded-full blur-3xl opacity-30" />
      </div>

      <motion.div 
        variants={fadeUp} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, amount: 0.35 }} 
        className={`mb-16 ${centered ? 'mx-auto max-w-4xl text-center' : 'max-w-5xl'}`}
      >
        <motion.p 
          animate={{ letterSpacing: ['0.2em', '0.25em', '0.2em'] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-6 text-sm font-black uppercase tracking-[0.2em] text-blue dark:text-blue-400"
        >
          {eyebrow}
        </motion.p>
        
        <h2 className="section-title mb-6">{title}</h2>
        
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted dark:text-slate-400">{text}</p>
      </motion.div>

      {children}
    </section>
  );
}

createRoot(document.getElementById('root')).render(
  <DarkModeProvider>
    <App />
  </DarkModeProvider>
);
