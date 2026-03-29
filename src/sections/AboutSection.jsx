import { Heart, ShieldCheck, Microscope, Leaf } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const values = [
  { icon:ShieldCheck, title:'ปลอดภัย', desc:'ได้มาตรฐาน สบส. และ ISO ทุกขั้นตอนผ่านการรับรองจากกระทรวงสาธารณสุข' },
  { icon:Microscope, title:'เทคโนโลยี', desc:'เครื่องมือและนวัตกรรมระดับสากล Pico Laser, HIFU, Stem Cell' },
  { icon:Heart, title:'ใส่ใจ', desc:'ดูแลทุกเคสอย่างใกล้ชิดโดยแพทย์เฉพาะทางผิวหนังและเวชศาสตร์ชะลอวัย' },
  { icon:Leaf, title:'ธรรมชาติ', desc:'เน้นการฟื้นฟูจากภายในด้วย Regenerative Medicine อย่าง Exosomes และ PRP' },
]

export default function AboutSection() {
  const ref = useScrollReveal()
  return (
    <section id="about" className="py-28 bg-white dark:bg-[#1A1A17] transition-colors duration-500" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="anim-up text-gold text-xs font-light tracking-[0.25em] uppercase">เกี่ยวกับเรา</span>
            <h2 className="anim-up d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 leading-tight relative gold-line">
              คลินิกเสริมความงาม<span className="text-olive dark:text-gold block">ครบวงจร</span>
            </h2>

            <p className="anim-up d2 text-sage dark:text-white/50 font-light mt-8 leading-relaxed max-w-lg">
              About Skin Clinic คลินิกเวชกรรมเสริมความงามสาขาเพชรเกษม ดูแลโดยทีมแพทย์ผิวหนังเฉพาะทาง
              ให้บริการครบวงจรทั้งรักษาสิว หลุมสิว ฝ้า กระ Filler Botox เลเซอร์
              รวมถึง Regenerative Medicine อย่าง Stem Cell, Exosomes และ PRP
            </p>
            <div className="flex gap-10 mt-10">
              {[{n:'10+',l:'ปีประสบการณ์'},{n:'10,000+',l:'เคสที่ดูแล'},{n:'5',l:'แพทย์เฉพาะทาง'}].map((s,i) => (
                <div key={i} className={`anim-up d${i+3}`}>
                  <p className="text-3xl font-bold text-olive-deep dark:text-gold">{s.n}</p>
                  <p className="text-xs text-sage dark:text-white/40 font-light mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {values.map((v,i) => (
              <div key={i} className={`anim-scale d${i+2} bg-warm dark:bg-white/[0.04] rounded-3xl p-7 hover:shadow-lg hover:shadow-olive/5 dark:hover:shadow-black/20 transition-all duration-500 hover:-translate-y-2 border border-transparent dark:border-white/5 ${i%2===1?'mt-10':''}`}>
                <div className="w-[52px] h-[52px] rounded-2xl bg-olive-deep/5 dark:bg-gold/10 flex items-center justify-center mb-5">
                  <v.icon size={22} className="text-olive dark:text-gold" />
                </div>
                <h3 className="text-base font-medium text-ink dark:text-white">{v.title}</h3>
                <p className="text-xs text-sage dark:text-white/40 font-light mt-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
