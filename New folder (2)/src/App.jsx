
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Wrench, Zap, Droplets, Shield, Sparkles, MessageCircle } from 'lucide-react'

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`max-w-6xl mx-auto px-6 md:px-10 ${className}`}>{children}</section>
)

const Card = ({ children, className = '' }) => (
  <motion.div
    whileHover={{ y: -6, scale: 1.01 }}
    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    className={`rounded-2xl p-6 bg-white/10 backdrop-blur border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.12)] ${className}`}
  >
    {children}
  </motion.div>
)

const GradientBG = () => (
  <div aria-hidden className='fixed inset-0 -z-10 overflow-hidden'>
    <div className='absolute -top-24 -left-24 h-[40rem] w-[40rem] bg-gradient-to-tr from-cyan-400/30 via-emerald-400/20 to-fuchsia-500/20 blur-3xl rounded-full animate-pulse' />
    <div className='absolute -bottom-24 -right-24 h-[38rem] w-[38rem] bg-gradient-to-tr from-fuchsia-500/20 via-cyan-400/20 to-emerald-400/20 blur-3xl rounded-full animate-pulse [animation-duration:5s]' />
  </div>
)

const Nav = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className='sticky top-0 z-40'>
      <nav className='max-w-6xl mx-auto px-6 md:px-10 py-4'>
        <div className='flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 backdrop-blur px-4 py-3'>
          <a href='#home' className='font-semibold tracking-tight text-white text-lg md:text-xl flex items-center gap-2'>
            <Sparkles className='h-5 w-5 text-emerald-300' />
            SmartFlow<span className='text-emerald-200'>.ae</span>
          </a>
          <div className='hidden md:flex items-center gap-6 text-white/90'>
            <a href='#services' className='hover:text-white'>Services</a>
            <a href='#why' className='hover:text-white'>Why Us</a>
            <a href='#process' className='hover:text-white'>How it Works</a>
            <a href='#contact' className='hover:text-white'>Contact</a>
            <a href='https://wa.me/971507002705' target='_blank' className='inline-flex items-center gap-2 rounded-full bg-emerald-500/90 hover:bg-emerald-500 px-4 py-2 text-sm font-semibold text-white'>
              <MessageCircle className='h-4 w-4'/> WhatsApp
            </a>
          </div>
          <button onClick={()=>setOpen(!open)} className='md:hidden text-white/90' aria-label='Toggle menu'>☰</button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className='md:hidden mt-2 rounded-2xl border border-white/20 bg-white/10 backdrop-blur p-4 text-white/90 space-y-2'>
              {[['Services','#services'],['Why Us','#why'],['How it Works','#process'],['Contact','#contact']].map(([label,href])=> (
                <a key={label} href={href} className='block py-2' onClick={()=>setOpen(false)}>{label}</a>
              ))}
              <a href='https://wa.me/971507002705' target='_blank' className='block py-2 font-semibold text-emerald-200'>WhatsApp Now</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

const Hero = () => (
  <Section id='home' className='pt-8 md:pt-14 pb-10 md:pb-16 text-center'>
    <GradientBG />
    <motion.h1
      initial={{opacity:0,y:20}}
      animate={{opacity:1,y:0}}
      transition={{duration:0.6}}
      className='text-3xl md:text-6xl font-extrabold tracking-tight text-white'
    >
      Electrical & Plumbing<br className='hidden md:block' />
      <span className='bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 via-cyan-200 to-fuchsia-200'>done the smart way</span>
    </motion.h1>
    <motion.p initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.15}} className='mt-4 md:mt-6 text-white/80 max-w-2xl mx-auto'>
      Licensed technical services in Ras Al Khaimah. Fast call‑outs, fair pricing, and a clean finish. New‑company hustle with pro‑grade quality.
    </motion.p>
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.25}} className='mt-6 md:mt-8 flex items-center justify-center gap-3 md:gap-4'>
      <a href='https://wa.me/971507002705' target='_blank' className='inline-flex items-center gap-2 rounded-full bg-emerald-500/90 hover:bg-emerald-500 px-5 py-3 font-semibold text-white'><Phone className='h-5 w-5'/>WhatsApp 050 700 2705</a>
      <a href='#services' className='inline-flex items-center gap-2 rounded-full border border-white/30 hover:border-white/60 px-5 py-3 font-semibold text-white/90'>See Services</a>
    </motion.div>
    <div className='mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 text-sm text-white/80'>
      {['24/7 Support','Same‑day Fix','Licensed','RAK‑based'].map((t)=>(
        <Card key={t} className='text-center py-4'>{t}</Card>
      ))}
    </div>
  </Section>
)

const Services = () => (
  <Section id='services' className='py-10 md:py-16'>
    <h2 className='text-2xl md:text-4xl font-bold text-white mb-6 md:mb-10'>Core Services</h2>
    <div className='grid md:grid-cols-3 gap-4 md:gap-6'>
      <Card>
        <div className='flex items-start gap-3'>
          <Zap className='h-6 w-6 text-emerald-300'/>
          <div>
            <h3 className='text-white font-semibold text-lg'>Electrical</h3>
            <p className='text-white/80 text-sm mt-1'>DB & breaker issues, short‑circuits, rewiring, sockets & lights, exhaust fans, appliances connection.</p>
          </div>
        </div>
      </Card>
      <Card>
        <div className='flex items-start gap-3'>
          <Droplets className='h-6 w-6 text-cyan-300'/>
          <div>
            <h3 className='text-white font-semibold text-lg'>Plumbing & Sanitary</h3>
            <p className='text-white/80 text-sm mt-1'>Leak fixes, mixers & faucets, traps, flush tanks, heaters, pumps & minor bathroom works.</p>
          </div>
        </div>
      </Card>
      <Card>
        <div className='flex items-start gap-3'>
          <Shield className='h-6 w-6 text-fuchsia-300'/>
          <div>
            <h3 className='text-white font-semibold text-lg'>Maintenance Plans</h3>
            <p className='text-white/80 text-sm mt-1'>Monthly/annual care for villas, shops, and offices. Preventive checks + priority call‑outs.</p>
          </div>
        </div>
      </Card>
    </div>
  </Section>
)

const Why = () => (
  <Section id='why' className='py-10 md:py-16'>
    <h2 className='text-2xl md:text-4xl font-bold text-white mb-6 md:mb-10'>Why SmartFlow</h2>
    <div className='grid md:grid-cols-3 gap-4 md:gap-6'>
      {[{
        title:'Transparent Pricing',
        body:'Upfront estimates and WhatsApp updates. No surprises, only solutions.'
      },{
        title:'Clean Work',
        body:'We protect floors, tidy up, and leave the site better than we found it.'
      },{
        title:'Licensed & Insured',
        body:'RAK trade‑licensed electrical & sanitary contractor you can trust.'
      }].map(({title,body})=> (
        <Card key={title}><h3 className='text-white font-semibold text-lg'>{title}</h3><p className='text-white/80 text-sm mt-2'>{body}</p></Card>
      ))}
    </div>
  </Section>
)

const Process = () => (
  <Section id='process' className='py-10 md:py-16'>
    <h2 className='text-2xl md:text-4xl font-bold text-white mb-6 md:mb-10'>How it Works</h2>
    <div className='grid md:grid-cols-4 gap-4 md:gap-6 text-white/90'>
      {['WhatsApp us','Get quote','We arrive','Job done & pay'].map((s, i)=>(
        <Card key={s}>
          <div className='text-4xl font-black text-white/50'>{String(i+1).padStart(2,'0')}</div>
          <div className='mt-2 font-semibold'>{s}</div>
        </Card>
      ))}
    </div>
  </Section>
)

const Contact = () => (
  <Section id='contact' className='py-10 md:py-16'>
    <div className='grid md:grid-cols-2 gap-6 items-stretch'>
      <Card className='h-full'>
        <h3 className='text-white text-xl font-semibold'>Book a visit</h3>
        <p className='text-white/80 text-sm mt-1'>Share your issue and location — we’ll confirm a time on WhatsApp.</p>
        <form onSubmit={(e)=> e.preventDefault()} className='mt-4 grid gap-3'>
          <input className='rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/60 focus:outline-none' placeholder='Your name' />
          <input className='rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/60 focus:outline-none' placeholder='WhatsApp number' />
          <textarea rows={4} className='rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/60 focus:outline-none' placeholder='Describe the issue' />
          <button className='rounded-xl bg-emerald-500/90 hover:bg-emerald-500 px-5 py-3 font-semibold text-white'>Send (demo)</button>
        </form>
      </Card>
      <Card className='h-full'>
        <h3 className='text-white text-xl font-semibold'>Contact</h3>
        <ul className='mt-3 space-y-2 text-white/90'>
          <li className='flex items-center gap-2'><Phone className='h-4 w-4'/> 050 700 2705</li>
          <li>WhatsApp: <a className='text-emerald-200 underline' href='https://wa.me/971507002705' target='_blank'>Click to chat</a></li>
          <li>Email: smartflow@example.com</li>
          <li>Area: Shaml, Ras Al Khaimah</li>
        </ul>
        <p className='text-white/70 text-sm mt-4'>Arabic/English/Hindi/Urdu supported.</p>
      </Card>
    </div>
  </Section>
)

export default function App () {
  return (
    <div className='min-h-screen bg-slate-900 text-white selection:bg-emerald-300/40'>
      <Nav />
      <Hero />
      <Services />
      <Why />
      <Process />
      <Contact />
      <footer className='mt-10 md:mt-16 py-10 border-t border-white/10 text-center text-white/60'>
        <Section>
          <div className='text-sm'>© {new Date().getFullYear()} SmartFlow Electrical & Plumbing — RAK, UAE</div>
          <div className='text-xs mt-2'>Licensed activities: Electrical Fitting Contracting • Plumbing & Sanitary Contracting</div>
        </Section>
      </footer>
    </div>
  )
}
