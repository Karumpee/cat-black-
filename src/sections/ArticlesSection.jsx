import { ArrowRight } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const arts = [
  {tag:'ความรู้',t:'Exosomes คืออะไร? ทำไมถึงนิยมในงานผิวหนัง',d:'สารสกัดบริสุทธิ์จาก Stem Cell ที่ช่วยฟื้นฟูผิวโดยไม่ใช้เซลล์สด',g:'from-olive-deep to-olive'},
  {tag:'เตรียมตัว',t:'5 สิ่งที่ต้องรู้ก่อนทำ Stem Cell',d:'เตรียมตัวอย่างไรให้ปลอดภัย ตามมาตรฐานกฎหมายไทย ตรวจสอบ COA และ Lot Number',g:'from-gold-dark to-gold'},
  {tag:'เปรียบเทียบ',t:'PRP vs Exosomes ต่างกันอย่างไร?',d:'เปรียบเทียบข้อดีข้อเสียของ Regenerative Medicine แต่ละชนิด',g:'from-olive to-olive-light'},
]

export default function ArticlesSection() {
  const ref = useScrollReveal()
  return (
    <section className="py-28 bg-warm dark:bg-[#1E1E1B] transition-colors duration-500" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-14">
          <div>
            <span className="anim-up text-gold text-xs font-light tracking-[0.25em] uppercase">Articles</span>
            <h2 className="anim-up d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 relative gold-line">บทความสุขภาพผิว</h2>
          </div>
          <button className="anim-up d2 hidden md:flex items-center gap-2 text-sm text-olive dark:text-gold/70 font-light hover:text-gold-dark dark:hover:text-gold hover:gap-3 transition-all duration-300">
            ดูทั้งหมด <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {arts.map((a,i) => (
            <article key={i} className={`anim-up d${i+2} group bg-white dark:bg-white/[0.04] rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-olive/5 dark:hover:shadow-black/20 transition-all duration-500 hover:-translate-y-2 border border-transparent dark:border-white/5 hover:border-gold-pale dark:hover:border-gold/15`}>
              <div className={`h-48 bg-gradient-to-br ${a.g} flex items-center justify-center p-8 relative overflow-hidden`}>
                <div className="absolute inset-0 shimmer" />
                <p className="relative text-white/60 text-sm font-light text-center">{a.tag}</p>
              </div>
              <div className="p-7">
                <span className="text-[10px] font-light text-gold-dark dark:text-gold bg-gold-pale dark:bg-gold/10 px-3 py-1 rounded-full">{a.tag}</span>
                <h3 className="text-base font-medium text-ink dark:text-white mt-3 group-hover:text-olive dark:group-hover:text-gold transition-colors duration-300">{a.t}</h3>
                <p className="text-xs text-sage dark:text-white/40 font-light mt-2 leading-relaxed">{a.d}</p>
                <button className="flex items-center gap-1.5 text-xs text-olive dark:text-gold/70 font-light mt-5 group-hover:text-gold-dark dark:group-hover:text-gold group-hover:gap-3 transition-all duration-300">
                  อ่านต่อ <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
