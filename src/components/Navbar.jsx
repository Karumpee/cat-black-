import { useState, useEffect } from 'react'
import { Menu, X, Phone, Sun, Moon } from 'lucide-react'
import useTheme from '../hooks/useTheme'

const links = [
  {href:'#home',label:'หน้าแรก'},{href:'#about',label:'เกี่ยวกับเรา'},{href:'#services',label:'บริการ'},
  {href:'#doctors',label:'ทีมแพทย์'},{href:'#stemcell',label:'Stem Cell'},{href:'#screening',label:'คัดกรอง'},
  {href:'#reviews',label:'รีวิว'},{href:'#contact',label:'ติดต่อ'},
]

export default function Navbar({ onBook }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { dark, toggle } = useTheme()

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
      scrolled
        ? 'bg-white dark:bg-[#111110] backdrop-blur-xl shadow-[0_2px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_24px_rgba(0,0,0,0.4)] py-3 border-b border-gold-pale/40 dark:border-white/5'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
            scrolled ? 'bg-olive-deep dark:bg-gold/20' : 'bg-olive-deep/10 dark:bg-white/20 backdrop-blur-sm'
          }`}>
            <span className={`font-bold text-sm ${scrolled ? 'text-gold-light dark:text-gold' : 'text-olive-deep dark:text-white'}`}>AS</span>
          </div>
          <div>
            <h1 className={`text-lg font-semibold tracking-tight leading-none transition-colors duration-500 ${
              scrolled ? 'text-olive-deep dark:text-white' : 'text-olive-deep dark:text-white'
            }`}>About Skin</h1>
            <p className={`text-[8px] font-light tracking-[0.3em] uppercase transition-colors duration-500 ${
              scrolled ? 'text-gold dark:text-gold/60' : 'text-gold dark:text-white/60'
            }`}>Clinic</p>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-0.5">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className={`px-3 py-2 rounded-lg text-[13px] font-light transition-all duration-300 ${
                scrolled
                  ? 'text-olive dark:text-white/60 hover:text-olive-deep dark:hover:text-gold hover:bg-warm dark:hover:bg-white/5'
                  : 'text-olive/70 dark:text-white/70 hover:text-olive-deep dark:hover:text-white'
              }`}>{l.label}</a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:0200000000" className={`flex items-center gap-1.5 text-sm font-light transition-colors duration-300 ${
            scrolled ? 'text-sage dark:text-white/40' : 'text-sage dark:text-white/60'
          }`}>
            <Phone size={14} /> 02-000-0000
          </a>

          {/* Theme Toggle */}
          <button onClick={toggle}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              scrolled
                ? 'bg-warm dark:bg-white/10 text-olive dark:text-gold hover:bg-gold-pale dark:hover:bg-white/15'
                : 'bg-olive-deep/5 dark:bg-white/10 text-olive dark:text-white/70 hover:bg-olive-deep/10 dark:hover:bg-white/20'
            }`}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button onClick={onBook}
            className="bg-olive-deep dark:bg-gold/90 hover:bg-olive dark:hover:bg-gold text-white dark:text-olive-deep px-7 py-2.5 rounded-full text-sm font-light transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
            นัดหมายเลย
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button onClick={toggle}
            className={`w-9 h-9 rounded-full flex items-center justify-center ${
              scrolled ? 'text-olive dark:text-gold' : 'text-olive dark:text-gold'
            }`}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button onClick={() => setOpen(!open)} className={`p-2 ${scrolled ? 'text-olive-deep dark:text-white' : 'text-olive-deep dark:text-white'}`}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white dark:bg-[#222220] border-t border-gold-pale dark:border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 space-y-1">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm font-light text-olive dark:text-white/70 hover:bg-warm dark:hover:bg-white/5 transition-all">{l.label}</a>
            ))}
            <button onClick={() => { onBook(); setOpen(false) }}
              className="w-full mt-3 bg-olive-deep dark:bg-gold/90 text-white dark:text-olive-deep py-3 rounded-xl text-sm font-medium">นัดหมายเลย</button>
          </div>
        </div>
      )}
    </nav>
  )
}
