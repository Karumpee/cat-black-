import { ChevronDown, Shield, Award, Users, Sparkles } from 'lucide-react'
import useTheme from '../hooks/useTheme'

export default function HeroSection({ onBook }) {
  const { dark } = useTheme()

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden transition-colors duration-500">
      {/* Light BG */}
      <div className="absolute inset-0 bg-white dark:hidden" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(184,169,126,0.08),transparent_60%)] dark:hidden" />

      {/* Dark BG */}
      <div className="absolute inset-0 hidden dark:block bg-gradient-to-br from-[#111110] via-[#1A1A17] to-[#222220]" />
      <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(ellipse_at_top_right,rgba(184,169,126,0.06),transparent_60%)]" />

      {/* Decorative */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gold/5 dark:bg-gold/3 rounded-full blur-[100px] float" />
      <div className="absolute bottom-24 left-10 w-80 h-80 bg-olive/5 dark:bg-gold/3 rounded-full blur-[100px] float d3" />

      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 bg-olive-deep/5 dark:bg-white/5 border border-olive/10 dark:border-white/10 text-olive dark:text-gold-light text-xs font-light px-5 py-2 rounded-full mb-8">
                <Sparkles size={14} className="text-gold" />
                Premium Aesthetic & Regenerative Clinic
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-olive-deep dark:text-white leading-[1.1]">
                About Skin
                <span className="block text-gold dark:text-gold-light font-light text-3xl md:text-4xl lg:text-5xl mt-3">Clinic</span>
              </h1>
            </div>

            <p className="text-lg md:text-xl text-sage dark:text-white/45 font-extralight leading-relaxed max-w-lg">
              คลินิกเสริมความงามครบวงจร
              <br />ดูแลโดยแพทย์เฉพาะทางที่คุณไว้วางใจได้
            </p>

            <div className="flex flex-wrap gap-4">
              <button onClick={onBook}
                className="bg-olive-deep dark:bg-gold text-white dark:text-olive-deep px-9 py-4 rounded-full text-sm font-medium hover:shadow-2xl hover:shadow-olive/15 dark:hover:shadow-gold/20 hover:-translate-y-1 transition-all duration-500">
                นัดหมายปรึกษาแพทย์
              </button>
              <a href="#services"
                className="border border-olive/20 dark:border-white/15 text-olive dark:text-white/70 px-9 py-4 rounded-full text-sm font-light hover:bg-olive-deep/5 dark:hover:bg-white/5 transition-all duration-500">
                ดูบริการทั้งหมด
              </a>
            </div>

            <div className="flex flex-wrap gap-8 pt-4">
              {[
                { icon:Shield, t:'มาตรฐาน สบส.' },
                { icon:Award, t:'แพทย์เฉพาะทาง' },
                { icon:Users, t:'ลูกค้า 10,000+' },
              ].map((b,i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <b.icon size={15} className="text-gold/70" />
                  <span className="text-sage/70 dark:text-white/30 text-xs font-light">{b.t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right card */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="w-[400px] h-[500px] rounded-[44px] bg-warm dark:bg-white/[0.04] border border-gold-pale dark:border-white/10 flex items-center justify-center overflow-hidden">
                <div className="text-center space-y-6 p-10">
                  <div className="w-24 h-24 mx-auto rounded-3xl bg-olive-deep/5 dark:bg-white/10 border border-olive/10 dark:border-white/10 flex items-center justify-center">
                    <span className="text-4xl font-bold text-olive/40 dark:text-white/40">AS</span>
                  </div>
                  <div>
                    <p className="text-olive-deep dark:text-white/80 text-xl font-medium tracking-wide">A Timeless You</p>
                    <p className="text-sage dark:text-white/30 text-sm font-light mt-2">ความงามที่เหนือกาลเวลา</p>
                  </div>
                  <div className="space-y-3 pt-2">
                    {['Stem Cell & Exosomes','Pico Laser & HIFU','Filler & Botox','Body Contouring'].map((t,i) => (
                      <div key={i} className="bg-olive-deep/[0.03] dark:bg-white/[0.05] border border-olive/[0.06] dark:border-white/[0.06] rounded-2xl px-5 py-3.5 text-left">
                        <p className="text-olive/60 dark:text-white/50 text-xs font-light">{t}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white dark:bg-[#2A2A27] rounded-2xl px-5 py-3 shadow-xl shadow-olive/10 dark:shadow-black/30 float border border-gold-pale/50 dark:border-white/10">
                <p className="text-olive-deep dark:text-gold text-xs font-semibold">⭐ 4.9 Rating</p>
                <p className="text-sage dark:text-white/40 text-[10px] font-light">จาก 2,400+ รีวิว</p>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-[#2A2A27] rounded-2xl px-5 py-3 shadow-xl shadow-olive/10 dark:shadow-black/30 float d2 border border-gold-pale/50 dark:border-white/10">
                <p className="text-olive-deep dark:text-gold text-xs font-semibold">🏥 สาขาเพชรเกษม</p>
                <p className="text-sage dark:text-white/40 text-[10px] font-light">About Skin Clinic</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ChevronDown size={22} className="text-olive/20 dark:text-white/20 animate-bounce" />
      </div>
    </section>
  )
}
