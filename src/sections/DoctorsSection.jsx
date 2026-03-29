import { Star, GraduationCap } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const docs = [
  {name:'พญ.สมศรี รักผิว',title:'ผู้อำนวยการคลินิก',spec:'แพทย์ผิวหนังเฉพาะทาง',edu:'วว.ตจวิทยา จุฬาฯ',exp:'12 ปี',r:4.9,av:'สม',tags:['Stem Cell','Laser','Anti-aging']},
  {name:'นพ.วิชัย เวชศาสตร์',title:'แพทย์ประจำ',spec:'Regenerative Medicine',edu:'วว.เวชศาสตร์ชะลอวัย มหิดล',exp:'8 ปี',r:4.8,av:'วช',tags:['MSC','PRP','Exosomes']},
  {name:'พญ.นภา ผิวงาม',title:'แพทย์ประจำ',spec:'เลเซอร์และเวชศาสตร์ชะลอวัย',edu:'วว.ตจวิทยา ศิริราช',exp:'10 ปี',r:4.9,av:'นภ',tags:['Pico Laser','HIFU','Filler']},
  {name:'นพ.ธนพล ศัลยแพทย์',title:'แพทย์ประจำ',spec:'ศัลยกรรมตกแต่ง',edu:'วว.ศัลยศาสตร์ตกแต่ง รามาฯ',exp:'9 ปี',r:4.8,av:'ธน',tags:['Lifting','Botox','Thread Lift']},
]

export default function DoctorsSection() {
  const ref = useScrollReveal()
  return (
    <section id="doctors" className="py-28 bg-white dark:bg-[#1A1A17] transition-colors duration-500" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="anim-up text-gold text-xs font-light tracking-[0.25em] uppercase">Our Doctors</span>
          <h2 className="anim-up d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 relative gold-line gold-line-c">ทีมแพทย์ผู้เชี่ยวชาญ</h2>
          <p className="anim-up d2 text-sage dark:text-white/45 font-light mt-6 max-w-xl mx-auto">ดูแลโดยแพทย์เฉพาะทางที่มีใบประกอบวิชาชีพ</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {docs.map((d,i) => (
            <div key={i} className={`anim-up d${i+2} group bg-warm dark:bg-white/[0.04] rounded-3xl p-7 text-center hover:shadow-xl hover:shadow-olive/5 dark:hover:shadow-black/20 transition-all duration-500 hover:-translate-y-3 border border-transparent dark:border-white/5`}>
              <div className="w-24 h-24 mx-auto rounded-[28px] bg-gradient-to-br from-olive-deep to-olive dark:from-gold/30 dark:to-gold/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-500 shadow-lg shadow-olive/15 dark:shadow-black/20">
                <span className="text-2xl font-semibold text-gold-light dark:text-gold">{d.av}</span>
              </div>
              <h3 className="text-base font-medium text-ink dark:text-white">{d.name}</h3>
              <p className="text-[11px] text-gold-dark dark:text-gold font-light mt-0.5">{d.title}</p>
              <p className="text-xs text-sage dark:text-white/40 font-light mt-1">{d.spec}</p>
              <div className="flex items-center justify-center gap-1.5 mt-3">
                <Star size={12} className="text-gold fill-gold" />
                <span className="text-xs font-medium text-ink dark:text-white">{d.r}</span>
                <span className="text-[10px] text-sage dark:text-white/40 font-light">• {d.exp}</span>
              </div>
              <div className="flex items-center justify-center gap-1 mt-2">
                <GraduationCap size={11} className="text-sage dark:text-white/30" />
                <p className="text-[10px] text-sage dark:text-white/30 font-light">{d.edu}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                {d.tags.map((t,j) => (
                  <span key={j} className="text-[10px] font-light text-olive dark:text-gold/70 bg-olive-deep/5 dark:bg-gold/10 px-2.5 py-1 rounded-full">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
