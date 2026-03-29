import { useState } from 'react'
import { Droplets, Zap, Sparkles, ScanFace, Syringe, MessageCircle, ArrowRight, Pill } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const cats = [
  {id:'all',l:'ทั้งหมด'},{id:'acne',l:'รักษาสิว'},{id:'melasma',l:'ฝ้า กระ จุดด่างดำ'},
  {id:'scar',l:'หลุมสิว แผลเป็น'},{id:'laser',l:'เลเซอร์'},{id:'lifting',l:'ยกกระชับ'},
  {id:'filler',l:'Filler & Botox'},{id:'body',l:'Body Program'},
]
const svcs = [
  {c:'acne',icon:Droplets,t:'Acne Clear Program',d:'รักษาสิวอักเสบ สิวอุดตัน สิวฮอร์โมน ด้วยเทคโนโลยีเฉพาะทาง',p:'฿3,500'},
  {c:'melasma',icon:Sparkles,t:'Melasma Bright Treatment',d:'ลดฝ้า กระ จุดด่างดำ ด้วย Pico Laser และสารสกัดเข้มข้น',p:'฿5,900'},
  {c:'scar',icon:ScanFace,t:'Scar Resurfacing',d:'รักษาหลุมสิวและแผลเป็น ด้วย Fractional Laser กระตุ้นคอลลาเจนใหม่',p:'฿7,500'},
  {c:'laser',icon:Zap,t:'Pico Laser Toning',d:'ปรับสีผิวสม่ำเสมอ ลดรอยดำ รูขุมขนกว้าง ไม่มี Downtime',p:'฿4,500'},
  {c:'lifting',icon:Sparkles,t:'HIFU Ultra Lifting',d:'ยกกระชับผิวหน้า ลดริ้วรอย กรอบหน้าชัด ไม่ต้องผ่าตัด',p:'฿12,000'},
  {c:'filler',icon:Syringe,t:'Filler ปรับรูปหน้า',d:'เติมเต็มร่องแก้ม จมูก คาง ริมฝีปาก ด้วย Filler คุณภาพสูง',p:'฿8,000'},
  {c:'filler',icon:Syringe,t:'Botulinum Toxin (Botox)',d:'ลดริ้วรอย ปรับรูปหน้าเรียว ลด Jaw ด้วย Botox แท้',p:'฿4,333'},
  {c:'body',icon:Pill,t:'Body Ultra Lifting',d:'กระชับสัดส่วน ลดไขมันเฉพาะจุด ผิวกระชับ ไม่หย่อนคล้อย',p:'฿4,333'},
  {c:'body',icon:Pill,t:'Fat Program',d:'สลายไขมัน รีดไขมัน ปรับรูปร่างอย่างมีประสิทธิภาพ',p:'฿8,333'},
  {c:'body',icon:Droplets,t:'Weight Loss IV',d:'วิตามินลดน้ำหนัก กระตุ้นเผาผลาญ ด้วยสารอาหารทางหลอดเลือด',p:'฿3,500'},
  {c:'acne',icon:Syringe,t:'Stem Cell Acne Repair',d:'ฟื้นฟูผิวหลังสิวด้วย MSC จากเนื้อเยื่อสายสะดือ',p:'฿18,000'},
  {c:'lifting',icon:Sparkles,t:'Exosome Rejuvenation',d:'ฟื้นฟูผิวระดับเซลล์ด้วย Exosomes บริสุทธิ์ ลดริ้วรอย',p:'฿15,900'},
  {c:'consult',icon:MessageCircle,t:'ปรึกษาแพทย์ผิวหนัง',d:'พบแพทย์เฉพาะทางเพื่อวิเคราะห์ปัญหาผิวเฉพาะบุคคล',p:'ฟรี'},
]

export default function ServicesSection() {
  const [act, setAct] = useState('all')
  const ref = useScrollReveal()
  const list = act === 'all' ? svcs : svcs.filter(s => s.c === act)

  return (
    <section id="services" className="py-28 bg-warm dark:bg-[#1E1E1B] transition-colors duration-500" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="anim-up text-gold text-xs font-light tracking-[0.25em] uppercase">Our Services</span>
          <h2 className="anim-up d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 relative gold-line gold-line-c">บริการของเรา</h2>
          <p className="anim-up d2 text-sage dark:text-white/45 font-light mt-6 max-w-2xl mx-auto">
            บริการดูแลผิวพรรณและความงามครบวงจร ตั้งแต่รักษาสิว ฝ้า กระ Filler Botox เลเซอร์ ไปจนถึง Stem Cell
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-12 anim-up d3">
          {cats.map(c => (
            <button key={c.id} onClick={() => setAct(c.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-light transition-all duration-300 ${
                act===c.id
                  ? 'bg-olive-deep dark:bg-gold/90 text-white dark:text-olive-deep shadow-md'
                  : 'bg-white dark:bg-white/5 text-sage dark:text-white/50 border border-gold-pale dark:border-white/10 hover:border-gold dark:hover:border-gold/40'
              }`}>{c.l}</button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((s,i) => (
            <div key={`${s.t}-${i}`}
              className="group bg-white dark:bg-white/[0.04] rounded-3xl p-7 hover:shadow-xl hover:shadow-olive/5 dark:hover:shadow-black/20 transition-all duration-500 hover:-translate-y-2 border border-transparent dark:border-white/5 hover:border-gold-pale dark:hover:border-gold/15">
              <div className="w-12 h-12 rounded-2xl bg-warm dark:bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-olive-deep/5 dark:group-hover:bg-gold/15 transition-colors duration-500">
                <s.icon size={22} className="text-olive dark:text-gold" />
              </div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-[15px] font-medium text-ink dark:text-white">{s.t}</h3>
                <span className="text-sm font-semibold text-gold-dark dark:text-gold whitespace-nowrap">{s.p}</span>
              </div>
              <p className="text-xs text-sage dark:text-white/40 font-light leading-relaxed mb-5">{s.d}</p>
              <button className="flex items-center gap-1.5 text-xs text-olive dark:text-gold/70 font-light group-hover:text-gold-dark dark:group-hover:text-gold group-hover:gap-3 transition-all duration-300">
                ดูรายละเอียด <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
