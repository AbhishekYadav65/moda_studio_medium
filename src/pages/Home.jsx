import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, ChevronDown, Instagram, Facebook, Twitter } from 'lucide-react';

const heroImage = 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80';
const collectionImages = [
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80',
];
const essentialsImages = [
  'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
];
const sustainabilityImage = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=80';

const letterAnimation = {
  hidden: { y: 100, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: { delay: i * 0.04, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const collectionsRef = useRef(null);
  const isCollectionsInView = useInView(collectionsRef, { once: false, margin: '-100px 0px' });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headlineLines = useMemo(
    () => ['Contemporary', 'fashion with', 'purpose'].map((line) => line.split('')),
    []
  );

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#2c2c2c]">
      <header id="top" className="relative min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})`, backgroundSize: '110%', backgroundPosition: 'center 40%' }}
        />
        <div className="absolute inset-0 bg-[#c4b3a3]/20 backdrop-blur-[2px]" />

        <nav className={`fixed inset-x-0 top-0 z-50 px-6 py-6 transition-all duration-300 md:px-12 ${scrolled ? 'bg-[#f8f7f4]/90 backdrop-blur-md shadow-sm' : 'bg-transparent backdrop-blur-sm'}`}>
          <div className="mx-auto flex max-w-screen-xl items-center justify-between">
            <a href="#top" className="font-['Space_Grotesk'] text-2xl tracking-tight text-[#2c2c2c]">
              moda.studio
            </a>
            <div className="hidden items-center gap-8 md:flex">
              {['Collections', 'Essentials', 'Sustainability', 'About'].map((label) => {
                const id = label.toLowerCase();
                return (
                  <a key={label} href={`#${id}`} className="text-sm uppercase tracking-[0.2em] font-light text-[#2c2c2c] transition-opacity hover:opacity-70">
                    {label}
                  </a>
                );
              })}
            </div>
            <button
              type="button"
              className="rounded-full border border-[#2c2c2c]/30 p-2 md:hidden"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 stroke-[#2c2c2c]" strokeWidth="1.5" strokeLinecap="round">
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            </button>
          </div>
          {isMenuOpen && (
            <div className="mx-auto mt-4 flex max-w-screen-xl flex-col gap-3 border-t border-[#2c2c2c]/20 pt-4 md:hidden">
              {['Collections', 'Essentials', 'Sustainability', 'About'].map((label) => {
                const id = label.toLowerCase();
                return (
                  <a key={label} href={`#${id}`} className="text-sm uppercase tracking-[0.2em] font-light text-[#2c2c2c]" onClick={() => setIsMenuOpen(false)}>
                    {label}
                  </a>
                );
              })}
            </div>
          )}
        </nav>

        <div className="relative z-10 flex min-h-screen flex-col justify-between px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto flex w-full max-w-screen-xl flex-1 items-center justify-center">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl rounded-lg border border-white/30 bg-white/10 px-8 py-10 backdrop-blur-sm md:px-12 md:py-16"
            >
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mb-6 text-sm uppercase tracking-[0.25em] text-[#2c2c2c]"
              >
                Designed with intention
              </motion.p>
              <motion.div className="mb-6 text-5xl leading-snug text-[#2c2c2c] md:text-8xl">
                {headlineLines.map((line, lineIndex) => (
                  <div key={`line-${lineIndex}`} className="whitespace-nowrap">
                    {line.map((char, charIndex) => (
                      <motion.span
                        key={`${char}-${lineIndex}-${charIndex}`}
                        custom={lineIndex * 10 + charIndex}
                        variants={letterAnimation}
                        initial="hidden"
                        animate="visible"
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </div>
                ))}
              </motion.div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.8, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8 h-px bg-[#2c2c2c]/70"
              />
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-2xl text-lg leading-relaxed text-[#2c2c2c]/80 md:text-xl"
              >
                Curated seasonal collections and sustainable essentials that define modern minimalism.
              </motion.p>
            </motion.div>
          </div>

          <motion.a
            href="#collections"
            style={{ opacity: heroOpacity }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#2c2c2c]/40 bg-transparent transition-colors duration-300 hover:bg-[#2c2c2c]/10 animate-bounce"
          >
            <ChevronDown className="h-5 w-5 text-[#2c2c2c]" />
          </motion.a>
        </div>
      </header>

      <main>
        <section id="collections" ref={collectionsRef} className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32">
          <div className="absolute left-0 top-0 h-40 w-full overflow-hidden md:h-64">
            <svg viewBox="0 0 3000 100" preserveAspectRatio="none" className="h-full w-[300%] animate-[wave_35s_linear_infinite]" style={{ animation: 'wave 35s linear infinite' }}>
              <path d="M0,40 C300,80 600,20 900,48 C1200,76 1500,18 1800,42 C2100,66 2400,40 3000,24 L3000,100 L0,100 Z" fill="rgba(210,195,180,0.15)" />
              <path d="M0,60 C250,35 550,56 850,42 C1150,28 1450,72 1750,53 C2050,34 2350,30 3000,40 L3000,100 L0,100 Z" fill="rgba(210,195,180,0.08)" />
            </svg>
          </div>
          <div className="relative z-10 mx-auto max-w-screen-xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="mb-16 grid gap-8 md:grid-cols-2">
              <div>
                <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#777]">Seasonal Collections</p>
                <h2 className="font-['Space_Grotesk'] text-3xl leading-tight text-[#2c2c2c] md:text-5xl">
                  Autumn / Winter
                  <br />
                  <span className="relative inline-block">
                    2025
                    <motion.span
                      initial={{ width: 0 }}
                      animate={isCollectionsInView ? { width: '100%' } : { width: 0 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute bottom-[-0.35rem] left-0 h-4 bg-[#d2c3b4]/30"
                    />
                  </span>
                </h2>
              </div>
              <div className="flex flex-col justify-between gap-6 md:items-end">
                <p className="max-w-lg text-lg leading-relaxed text-[#555]">
                  Sculptural silhouettes, tactile layers, and a palette of olive, sand, and charcoal shaped for considered dressing.
                </p>
                <motion.a
                  href="#about"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#2c2c2c] px-5 py-3 text-sm uppercase tracking-[0.2em] text-[#2c2c2c] transition-colors duration-300 hover:bg-[#2c2c2c] hover:text-white"
                >
                  <span>Explore the collection</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
                </motion.a>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={staggerContainer} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'Oversized Wool Coat', description: 'Soft structure and long drape.', image: collectionImages[0] },
                { title: 'Structured Blazer', description: 'A sharp line for elevated essentials.', image: collectionImages[1] },
                { title: 'Pleated Trousers', description: 'Quiet movement in a refined silhouette.', image: collectionImages[2] },
              ].map((item) => (
                <motion.article key={item.title} variants={fadeIn} className="group">
                  <img src={item.image} alt={item.title} className="aspect-[5/6] w-full rounded-lg object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="mt-5">
                    <h3 className="font-['Space_Grotesk'] text-xl text-[#2c2c2c]">{item.title}</h3>
                    <p className="mt-2 text-lg leading-relaxed text-[#555]">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <motion.a href="#essentials" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="mt-14 flex items-center justify-center gap-2 border-b border-[#2c2c2c]/40 pb-2 text-sm uppercase tracking-[0.2em] text-[#2c2c2c]">
              <span>View Full Collection</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </section>

        <section id="sustainability" className="bg-[#e9e5de] px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto flex max-w-screen-xl flex-col gap-12 md:flex-row-reverse md:items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="md:w-1/2">
              <img src={sustainabilityImage} alt="Sustainable fashion studio" className="aspect-[4/5] w-full rounded-lg object-cover shadow-lg" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="md:w-1/2">
              <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#777]">Sustainability</p>
              <h2 className="mb-6 font-['Space_Grotesk'] text-3xl leading-tight text-[#2c2c2c] md:text-5xl">A commitment to better practices</h2>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-[#555]">
                Every piece is shaped around longevity, responsible sourcing, and a more thoughtful relationship between maker and wearer.
              </p>
              <ul className="space-y-4">
                {['95% natural or recycled materials in every product', 'Carbon-neutral manufacturing practices', 'Plastic-free packaging and shipping'].map((item) => (
                  <li key={item} className="flex items-start gap-4 text-lg text-[#2c2c2c]">
                    <span className="mt-2 flex h-5 w-5 items-center justify-center rounded-full border border-[#2c2c2c]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#2c2c2c]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        <section id="essentials" className="px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto max-w-screen-xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="mb-12 max-w-2xl">
              <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#777]">Timeless Design</p>
              <h2 className="mb-4 font-['Space_Grotesk'] text-3xl leading-tight text-[#2c2c2c] md:text-5xl">The Essentials</h2>
              <p className="text-lg leading-relaxed text-[#555]">
                Cornerstone pieces designed to move effortlessly between seasons and settings.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={staggerContainer} className="grid gap-1 md:grid-cols-3">
              {[
                { title: 'The Classic Tee', description: 'Soft cotton with crisp structure.', image: essentialsImages[0] },
                { title: 'Relaxed Shirt', description: 'Balanced drape and understated refinement.', image: essentialsImages[1] },
                { title: 'Straight Leg Denim', description: 'A clean line with lasting comfort.', image: essentialsImages[2] },
              ].map((item) => (
                <motion.article key={item.title} variants={fadeIn} className="group relative aspect-square overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="font-['Space_Grotesk'] text-2xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="about" className="bg-[#2c2c2c] px-6 py-24 text-white md:px-12 md:py-32">
          <div className="mx-auto flex max-w-screen-xl flex-col gap-12 md:flex-row">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="md:w-2/5">
              <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#aaa]">About</p>
              <h2 className="font-['Space_Grotesk'] text-3xl leading-tight md:text-5xl">Our approach to fashion</h2>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="md:w-3/5">
              <p className="mb-6 text-lg leading-relaxed text-white/80">
                Founded in 2018, moda.studio is built on the belief that modern dressing should feel timeless, considered, and quietly luxurious.
              </p>
              <p className="mb-8 text-lg leading-relaxed text-white/80">
                We partner with ethical European manufacturers and create garments that balance deliberate minimalism with lasting quality.
              </p>
              <a href="#top" className="inline-flex items-center gap-2 border-b border-white/60 pb-1 text-sm uppercase tracking-[0.2em] text-white">
                <span>Learn More About Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto flex max-w-screen-xl flex-col items-center text-center">
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="mb-4 text-sm uppercase tracking-[0.25em] text-[#777]">Stay Connected</motion.p>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="mb-8 max-w-2xl font-['Space_Grotesk'] text-3xl leading-tight text-[#2c2c2c] md:text-5xl">Subscribe for early collection access and studio insights</motion.h2>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <input type="email" placeholder="Email address" className="flex-1 border border-black/20 border-l border-t border-b bg-transparent px-4 py-3 text-sm uppercase tracking-[0.2em] text-[#2c2c2c] outline-none" />
              <button className="bg-black px-6 py-3 text-sm uppercase tracking-[0.2em] text-white">Subscribe</button>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-screen-xl gap-10 md:grid-cols-4">
          <div>
            <p className="font-['Space_Grotesk'] text-2xl tracking-tight text-[#2c2c2c]">moda.studio</p>
            <p className="mt-4 max-w-xs text-lg leading-relaxed text-[#555]">Minimal luxury for modern living, crafted with intention and care.</p>
            <div className="mt-6 flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, index) => (
                <a key={index} href="#" className="rounded-full border border-[#2c2c2c]/20 p-2 text-[#2c2c2c] transition-colors hover:bg-[#2c2c2c] hover:text-white">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-[0.25em] text-[#777]">Collections</h3>
            <ul className="mt-4 space-y-3 text-lg text-[#555]">
              <li>Winter 2025</li>
              <li>Spring / Summer 2025</li>
              <li>Archive</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-[0.25em] text-[#777]">Information</h3>
            <ul className="mt-4 space-y-3 text-lg text-[#555]">
              <li>About Us</li>
              <li>Sustainability</li>
              <li>Production</li>
              <li>Stockists</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-[0.25em] text-[#777]">Legal</h3>
            <ul className="mt-4 space-y-3 text-lg text-[#555]">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Shipping &amp; Returns</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-screen-xl flex-col border-t border-gray-200 pt-8 text-center md:flex-row md:justify-between">
          <p className="text-sm font-light text-[#777]">© 2023 moda.studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
