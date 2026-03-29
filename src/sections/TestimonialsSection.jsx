import { Star, Quote } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const revs = [
  {name:'คุณพิมพ์ใจ',svc:'Exosome Rejuvenation',r:5,text:'ผิวหน้าดีขึ้นมากหลังทำ Exosome ครั้งที่ 3 ริ้วรอยจางลง ผิวแน่นขึ้น คุณหมอดูแลดีมาก อธิบายทุกขั้นตอนชัดเจน',date:'2 สัปดาห์ก่อน'},
  {name:'คุณนิชา',svc:'Pico Laser Toning',r:5,text:'ทำ Pico Laser มา 5 ครั้ง ฝ้าจางลงเห็นได้ชัด ผิวสม่ำเสมอขึ้น ไม่เจ็บเลย Downtime น้อยมาก กลับไปทำงานได้เลย',date:'1 เดือนก่อน'},
  {name:'คุณแพร',svc:'Stem Cell Acne Repair',r:5,text:'เป็นสิวมานาน ลองทำ Stem Cell ผิวดีขึ้นจริงๆ หลุมสิวตื้นขึ้น ผิวเรียบเนียน คุณหมอใส่ใจมาก มีการตรวจ COA ให้ดูก่อนทำ',date:'3 สัปดาห์ก่อน'},
  {name:'คุณเบล',svc:'Filler ปรับรูปหน้า',r:5,text:'ทำ Filler จมูกและคาง หน้าดูมีมิติขึ้นมาก เป็นธรรมชาติ ไม่ดูเกินไป คุณหมอฝีมือดี คลินิกสะอาดมาก',date:'1 เดือนก่อน'},
]

export default function TestimonialsSection() {
  const ref = useScrollReveal()
  return (
    <section id="reviews" className="py-28 bg-warm dark:bg-[#1E1E1B] transition-colors duration-500" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="anim-up text-gold text-xs font-light tracking-[0.25em] uppercase">Testimonials</span>
          <h2 className="anim-up d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 relative gold-line gold-line-c">รีวิวจากลูกค้า</h2>
          <p className="anim-up d2 text-sage dark:text-white/45 font-light mt-6">เสียงจากผู้ใช้บริการจริง</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {revs.map((rv,i) => (
            <div key={i} className={`anim-up d${i+2} group bg-white dark:bg-white/[0.04] rounded-3xl p-8 hover:shadow-lg hover:shadow-olive/5 dark:hover:shadow-black/20 transition-all duration-500 hover:-translate-y-1 border border-transparent dark:border-white/5 hover:border-gold-pale dark:hover:border-gold/15`}>
              <Quote size={28} className="text-gold-pale dark:text-gold/20 mb-5" />
              <p className="text-sm text-ink dark:text-white/70 font-light leading-relaxed">{rv.text}</p>
              <div className="flex items-center gap-1 mt-5">
                {Array.from({length:rv.r}).map((_,j) => <Star key={j} size={14} className="text-gold fill-gold" />)}
              </div>
              <div className="flex items-center justify-between mt-5 pt-5 border-t border-gold-pale/60 dark:border-white/5">
                <div>
                  <p className="text-sm font-medium text-ink dark:text-white">{rv.name}</p>
                  <p className="text-xs text-sage dark:text-white/40 font-light">{rv.svc}</p>
                </div>
                <span className="text-[10px] text-sage dark:text-white/30 font-light">{rv.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
