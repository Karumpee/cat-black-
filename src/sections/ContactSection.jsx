import { MapPin, Phone, Clock, Mail, MessageCircle } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const info = [
  {icon:MapPin,t:'ที่อยู่',d:'About Skin Clinic สาขาเพชรเกษม กรุงเทพฯ'},
  {icon:Phone,t:'โทรศัพท์',d:'02-000-0000 / 091-000-0000'},
  {icon:Mail,t:'อีเมล',d:'info@aboutskinclinic.com'},
  {icon:MessageCircle,t:'Line Official',d:'@aboutskinclinic'},
  {icon:Clock,t:'เวลาทำการ',d:'จันทร์ - เสาร์ 10:00 - 20:00 น. / อาทิตย์ 10:00 - 18:00 น.'},
]

export default function ContactSection() {
  const ref = useScrollReveal()
  return (
    <section id="contact" className="py-28 bg-white dark:bg-[#1A1A17] transition-colors duration-500" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="anim-up text-gold text-xs font-light tracking-[0.25em] uppercase">Contact Us</span>
          <h2 className="anim-up d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 relative gold-line gold-line-c">ติดต่อเรา</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="anim-left d2 bg-warm dark:bg-[#111110] border border-gold-pale dark:border-white/10 rounded-3xl overflow-hidden h-[420px] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,169,126,0.05),transparent_70%)]" />
            <div className="relative text-center">
              <MapPin size={40} className="text-gold/50 mx-auto mb-4" />
              <p className="text-lg text-ink dark:text-white font-medium">About Skin Clinic</p>
              <p className="text-sm text-sage dark:text-white/40 font-light mt-1">สาขาเพชรเกษม</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                className="inline-block mt-6 px-7 py-2.5 rounded-full text-xs font-light text-olive-deep dark:text-gold-light border border-olive/20 dark:border-gold/25 hover:bg-olive-deep hover:text-white dark:hover:bg-gold dark:hover:text-olive-deep transition-all duration-300">
                เปิดแผนที่
              </a>
            </div>
          </div>
          <div className="space-y-4">
            {info.map((item,i) => (
              <div key={i} className={`anim-right d${i+2} flex items-start gap-4 bg-warm dark:bg-white/[0.04] rounded-2xl p-5 hover:shadow-md hover:shadow-olive/5 dark:hover:shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 border border-transparent dark:border-white/5 hover:border-gold-pale dark:hover:border-gold/15`}>
                <div className="w-11 h-11 rounded-xl bg-olive-deep/5 dark:bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-olive dark:text-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-ink dark:text-white">{item.t}</h4>
                  <p className="text-xs text-sage dark:text-white/40 font-light mt-0.5 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
