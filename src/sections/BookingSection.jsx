import { CalendarHeart, Clock, Phone, MessageCircle } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const steps = [
  {n:'01',t:'ลงทะเบียน',d:'กรอกข้อมูลและคัดกรองสุขภาพเบื้องต้นผ่านระบบออนไลน์หรือ Tablet ที่คลินิก'},
  {n:'02',t:'ปรึกษาแพทย์',d:'แพทย์ประเมินปัญหาผิว เลือกชนิด Stem Cell บันทึก Lot Number และ COA'},
  {n:'03',t:'รับบริการ',d:'ทำหัตถการโดยแพทย์เฉพาะทาง ตัดสต็อกตาม Lot Number บันทึก Before/After'},
  {n:'04',t:'ติดตามผล',d:'ระบบนัดหมายอัตโนมัติผ่าน SMS/Line พร้อมคำแนะนำดูแลหลังทำ'},
]

export default function BookingSection({ onBook }) {
  const ref = useScrollReveal()
  return (
    <section className="py-28 bg-white dark:bg-[#1A1A17] transition-colors duration-500" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="anim-left text-gold text-xs font-light tracking-[0.25em] uppercase">How It Works</span>
            <h2 className="anim-left d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 leading-tight relative gold-line">
              ขั้นตอนการ<span className="text-olive dark:text-gold block">รับบริการ</span>
            </h2>

            <div className="space-y-7 mt-12">
              {steps.map((s,i) => (
                <div key={i} className={`anim-left d${i+2} flex gap-6 group`}>
                  <div className="flex flex-col items-center">
                    <div className="w-[52px] h-[52px] rounded-2xl bg-olive-deep dark:bg-gold/20 text-gold-light dark:text-gold flex items-center justify-center text-sm font-semibold group-hover:scale-110 transition-transform duration-500 shadow-md shadow-olive/10 dark:shadow-black/20">
                      {s.n}
                    </div>
                    {i<steps.length-1&&<div className="w-px h-full bg-gold-pale dark:bg-white/10 mt-3" />}
                  </div>
                  <div className="pb-4">
                    <h4 className="text-base font-medium text-ink dark:text-white">{s.t}</h4>
                    <p className="text-sm text-sage dark:text-white/40 font-light mt-1 leading-relaxed">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="anim-right d2 bg-warm dark:bg-white/[0.04] rounded-[32px] p-8 md:p-10 border border-gold-pale dark:border-white/5">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-olive-deep dark:bg-gold/20 flex items-center justify-center mb-5 shadow-lg shadow-olive/15 dark:shadow-black/20">
                <CalendarHeart size={28} className="text-gold-light dark:text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-ink dark:text-white">นัดหมายวันนี้</h3>
              <p className="text-sm text-sage dark:text-white/45 font-light mt-2">ปรึกษาแพทย์ผิวหนังเฉพาะทาง ฟรี</p>
            </div>
            <div className="space-y-3 mb-8">
              {[
                {icon:Clock,t:'เปิดให้บริการ',d:'จันทร์ - เสาร์ 10:00 - 20:00 น.'},
                {icon:Phone,t:'โทรนัดหมาย',d:'02-000-0000'},
                {icon:MessageCircle,t:'Line Official',d:'@aboutskinclinic'},
              ].map((item,i) => (
                <div key={i} className="flex items-center gap-4 bg-white dark:bg-white/[0.03] rounded-2xl p-4 hover:shadow-md hover:shadow-olive/5 dark:hover:shadow-black/10 transition-all duration-300 border border-transparent dark:border-white/5">
                  <item.icon size={18} className="text-gold" />
                  <div>
                    <p className="text-sm font-light text-ink dark:text-white/70">{item.t}</p>
                    <p className="text-xs text-sage dark:text-white/40 font-light">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={onBook}
              className="w-full py-4 rounded-2xl text-base font-medium text-white dark:text-olive-deep bg-olive-deep dark:bg-gold/90 hover:bg-olive dark:hover:bg-gold transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
              นัดหมายออนไลน์
            </button>
            <p className="text-center text-[10px] text-sage dark:text-white/30 font-light mt-3">ปรึกษาเบื้องต้นฟรี • ไม่มีค่ามัดจำ</p>
          </div>
        </div>
      </div>
    </section>
  )
}
