import { Dna, Droplets, FlaskConical, Syringe, ShieldCheck, FileCheck } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const types = [
  {icon:Dna,t:'MSC — Cord Tissue',sub:'Mesenchymal Stem Cells',d:'สเต็มเซลล์จากเนื้อเยื่อสายสะดือ เป็นที่นิยมและปลอดภัยที่สุดในเชิงพาณิชย์ ผ่านการรับรองจากธนาคารสเต็มเซลล์ที่จดทะเบียนถูกต้อง',tags:['ปลอดภัยสูง','นิยมที่สุด','COA Certified']},
  {icon:FlaskConical,t:'MSC — Adipose Tissue',sub:'จากไขมันตัวเอง',d:'สเต็มเซลล์ที่แยกได้จากไขมันของผู้รับบริการเอง ต้องผ่านกระบวนการดูดไขมันและปั่นแยกในห้องแล็บมาตรฐาน',tags:['Autologous','เซลล์ตัวเอง']},
  {icon:Droplets,t:'Exosomes',sub:'สารสกัดบริสุทธิ์จาก Stem Cell',d:'ไม่ใช่เซลล์สด ลดความเสี่ยงการแพ้ เป็นที่นิยมมากในงานผิวหนัง ช่วยฟื้นฟูและกระตุ้นการซ่อมแซมผิว',tags:['ยอดนิยม','ลดความเสี่ยงแพ้','งานผิวหนัง']},
  {icon:Syringe,t:'PRP',sub:'Platelet Rich Plasma',d:'เกล็ดเลือดเข้มข้นจากเลือดของผู้รับบริการเอง กระตุ้นคอลลาเจนและการฟื้นฟูผิว จัดอยู่ในหมวด Regenerative Medicine',tags:['Regenerative','เลือดตัวเอง','ปลอดภัย']},
]

export default function StemCellSection() {
  const ref = useScrollReveal()
  return (
    <section id="stemcell" className="py-28 bg-warm dark:bg-[#111110] transition-colors duration-500 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="anim-up text-gold text-xs font-light tracking-[0.25em] uppercase">Regenerative Medicine</span>
          <h2 className="anim-up d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 relative gold-line gold-line-c">Stem Cell & Exosomes</h2>

          <p className="anim-up d2 text-sage dark:text-white/45 font-light mt-4 max-w-2xl mx-auto">
            เทคโนโลยีฟื้นฟูผิวระดับเซลล์ ทุกผลิตภัณฑ์มาจาก Lab ที่ได้มาตรฐาน ISO
            และได้รับการรับรองจากกระทรวงสาธารณสุข พร้อม Lot Number และ COA ทุกครั้ง
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {types.map((item,i) => (
            <div key={i} className={`anim-scale d${i+2} group bg-white dark:bg-white/[0.04] border border-gold-pale dark:border-white/[0.08] rounded-3xl p-8 hover:shadow-xl hover:shadow-olive/5 dark:hover:shadow-black/20 hover:border-gold/30 dark:hover:border-gold/20 transition-all duration-500 hover:-translate-y-2`}>
              <div className="w-14 h-14 rounded-2xl bg-olive-deep/5 dark:bg-gold/15 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <item.icon size={24} className="text-olive dark:text-gold-light" />
              </div>
              <h3 className="text-lg font-medium text-ink dark:text-white">{item.t}</h3>
              <p className="text-gold-dark dark:text-gold/50 text-xs font-light mt-0.5">{item.sub}</p>
              <p className="text-sage dark:text-white/50 text-sm font-light mt-4 leading-relaxed">{item.d}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {item.tags.map((tag,j) => (
                  <span key={j} className="text-[10px] font-light text-olive dark:text-gold-light/70 bg-olive-deep/5 dark:bg-gold/10 border border-olive/10 dark:border-gold/10 px-3 py-1.5 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="anim-up d6 mt-14 bg-white dark:bg-white/[0.03] border border-gold-pale dark:border-white/[0.08] rounded-3xl p-8 flex flex-col md:flex-row items-start gap-6">
          <div className="flex gap-4 flex-shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
              <ShieldCheck size={22} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gold-pale dark:bg-gold/10 flex items-center justify-center">
              <FileCheck size={22} className="text-gold-dark dark:text-gold-light" />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-olive-deep dark:text-gold-light">มาตรฐานความปลอดภัยตามกฎหมายไทย</h4>
            <p className="text-sage dark:text-white/40 text-xs font-light mt-2 leading-relaxed">
              ทุกการรักษาด้วย Stem Cell มีการบันทึก Lot Number และใบรับรองผลแล็บ (COA)
              จากธนาคารสเต็มเซลล์ที่จดทะเบียนถูกต้อง คลินิกมีใบอนุญาตประกอบสถานพยาบาล
              และแพทย์ทุกท่านมีใบประกอบวิชาชีพ
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
