import { Heart } from 'lucide-react'

const cols = [
  {t:'บริการ',ls:['รักษาสิว','ฝ้า กระ จุดด่างดำ','Filler & Botox','เลเซอร์','Stem Cell','Body Program']},
  {t:'ข้อมูล',ls:['เกี่ยวกับเรา','ทีมแพทย์','บทความ','รีวิว','คัดกรองสุขภาพ']},
  {t:'ช่วยเหลือ',ls:['นัดหมาย','ติดต่อเรา','แผนที่','นโยบายความเป็นส่วนตัว']},
]

export default function Footer() {
  return (
    <footer className="bg-warm dark:bg-[#111110] border-t border-gold-pale/50 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-olive-deep dark:bg-gold/15 flex items-center justify-center">
                <span className="text-gold-light dark:text-gold font-bold text-sm">AS</span>
              </div>
              <div>
                <h3 className="text-base font-semibold leading-none text-ink dark:text-white">About Skin</h3>
                <p className="text-[8px] font-light tracking-[0.3em] text-gold dark:text-gold/50 uppercase">Clinic</p>
              </div>
            </div>

            <p className="text-xs text-sage dark:text-white/35 font-light leading-relaxed">
              คลินิกเสริมความงามครบวงจร สาขาเพชรเกษม ดูแลโดยแพทย์เฉพาะทาง มาตรฐานความปลอดภัยตามกฎหมายไทย
            </p>
          </div>
          {cols.map((c,i) => (
            <div key={i}>
              <h4 className="text-sm font-medium text-olive-deep dark:text-gold-light mb-5">{c.t}</h4>
              <ul className="space-y-2.5">
                {c.ls.map((l,j) => <li key={j}><a href="#" className="text-xs text-sage dark:text-white/35 font-light hover:text-olive-deep dark:hover:text-gold transition-colors duration-300">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gold-pale/50 dark:border-white/5 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sage/70 dark:text-white/25 font-light">© 2569 About Skin Clinic. สงวนลิขสิทธิ์ทุกประการ</p>
          <p className="text-xs text-sage/70 dark:text-white/25 font-light flex items-center gap-1">Made with <Heart size={10} className="text-gold fill-gold" /> in Bangkok</p>
        </div>
      </div>
    </footer>
  )
}
