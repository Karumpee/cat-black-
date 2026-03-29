import { useState } from 'react'
import { X, CalendarDays, User, Phone, MessageCircle, Clock, CheckCircle2 } from 'lucide-react'

const svcs = ['ปรึกษาแพทย์ผิวหนัง (ฟรี)','Exosome Rejuvenation','Stem Cell Therapy (MSC)','PRP Skin Rejuvenation','Pico Laser Toning','HIFU Ultra Lifting','Filler ปรับรูปหน้า','Botulinum Toxin (Botox)','Acne Clear Program','Melasma Treatment','Scar Resurfacing','Body Ultra Lifting','Fat Program']
const times = ['10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00']

export default function BookingModal({ onClose }) {
  const [step, setStep] = useState(1)
  const [f, setF] = useState({name:'',phone:'',svc:'',date:'',time:'',line:''})
  const u = (k,v) => setF(p=>({...p,[k]:v}))
  const ok = () => step===1 ? f.name&&f.phone : step===2 ? f.svc&&f.date&&f.time : true

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-olive-deep/50 dark:bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white dark:bg-[#222220] rounded-[32px] w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl border border-gold-pale/50 dark:border-white/10">

        <div className="sticky top-0 bg-white dark:bg-[#222220] rounded-t-[32px] px-7 pt-7 pb-4 border-b border-gold-pale dark:border-white/10 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-ink dark:text-white">นัดหมายออนไลน์</h2>
              <p className="text-xs text-sage dark:text-white/40 font-light mt-0.5">ขั้นตอนที่ {step} จาก 3</p>
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-warm dark:bg-white/10 flex items-center justify-center hover:bg-gold-pale dark:hover:bg-white/15 transition-all">
              <X size={18} className="text-ink dark:text-white" />
            </button>
          </div>
          <div className="flex gap-2 mt-4">
            {[1,2,3].map(s=><div key={s} className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${s<=step?'bg-olive-deep dark:bg-gold':'bg-gold-pale/50 dark:bg-white/10'}`}/>)}
          </div>
        </div>

        <div className="p-7">
          {step===1&&(
            <div className="space-y-5">
              <h3 className="text-base font-medium text-ink dark:text-white">ข้อมูลผู้นัดหมาย</h3>
              {[{icon:User,k:'name',ph:'กรอกชื่อ-นามสกุล',lb:'ชื่อ-นามสกุล',tp:'text'},{icon:Phone,k:'phone',ph:'0XX-XXX-XXXX',lb:'เบอร์โทรศัพท์',tp:'tel'},{icon:MessageCircle,k:'line',ph:'Line ID (ถ้ามี)',lb:'Line ID',tp:'text'}].map(({icon:Ic,k,ph,lb,tp})=>(
                <div key={k}>
                  <label className="text-xs text-sage dark:text-white/40 font-light mb-1.5 block">{lb}</label>
                  <div className="flex items-center gap-3 bg-warm dark:bg-white/5 rounded-xl px-4 py-3 border border-gold-pale dark:border-white/10 focus-within:border-gold dark:focus-within:border-gold/40 transition-all">
                    <Ic size={16} className="text-gold" />
                    <input type={tp} value={f[k]} onChange={e=>u(k,e.target.value)} placeholder={ph} className="flex-1 bg-transparent text-sm font-light text-ink dark:text-white outline-none placeholder:text-sage/40 dark:placeholder:text-white/20" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {step===2&&(
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-medium text-ink dark:text-white mb-3">เลือกบริการ</h3>
                <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
                  {svcs.map(s=>(
                    <button key={s} onClick={()=>u('svc',s)} className={`text-left px-4 py-3 rounded-xl text-sm font-light transition-all duration-300 ${f.svc===s?'bg-olive-deep dark:bg-gold/90 text-white dark:text-olive-deep shadow-md':'bg-warm dark:bg-white/5 text-ink dark:text-white/70 hover:bg-gold-pale/50 dark:hover:bg-white/10'}`}>{s}</button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-base font-medium text-ink dark:text-white mb-3">เลือกวันที่</h3>
                <div className="flex items-center gap-3 bg-warm dark:bg-white/5 rounded-xl px-4 py-3 border border-gold-pale dark:border-white/10 focus-within:border-gold dark:focus-within:border-gold/40 transition-all">
                  <CalendarDays size={16} className="text-gold" />
                  <input type="date" value={f.date} onChange={e=>u('date',e.target.value)} className="flex-1 bg-transparent text-sm font-light text-ink dark:text-white outline-none" />
                </div>
              </div>
              <div>
                <h3 className="text-base font-medium text-ink dark:text-white mb-3">เลือกเวลา</h3>
                <div className="grid grid-cols-4 gap-2">
                  {times.map(t=>(
                    <button key={t} onClick={()=>u('time',t)} className={`py-2.5 rounded-xl text-xs font-light transition-all duration-300 ${f.time===t?'bg-olive-deep dark:bg-gold/90 text-white dark:text-olive-deep shadow-md':'bg-warm dark:bg-white/5 text-ink dark:text-white/70 hover:bg-gold-pale/50 dark:hover:bg-white/10'}`}><Clock size={10} className="inline mr-1"/>{t}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step===3&&(
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mb-5">
                <CheckCircle2 size={40} className="text-emerald-500" />
              </div>
              <h3 className="text-xl font-semibold text-ink dark:text-white">นัดหมายสำเร็จ</h3>
              <p className="text-sm text-sage dark:text-white/45 font-light mt-2 max-w-xs mx-auto">เจ้าหน้าที่จะติดต่อกลับเพื่อยืนยันภายใน 30 นาที</p>
              <div className="bg-warm dark:bg-white/5 rounded-2xl p-5 mt-6 text-left space-y-2 border border-gold-pale dark:border-white/10">
                <p className="text-xs text-sage dark:text-white/40 font-light">ชื่อ: <span className="text-ink dark:text-white">{f.name}</span></p>
                <p className="text-xs text-sage dark:text-white/40 font-light">โทร: <span className="text-ink dark:text-white">{f.phone}</span></p>
                <p className="text-xs text-sage dark:text-white/40 font-light">บริการ: <span className="text-ink dark:text-white">{f.svc}</span></p>
                <p className="text-xs text-sage dark:text-white/40 font-light">วันที่: <span className="text-ink dark:text-white">{f.date}</span></p>
                <p className="text-xs text-sage dark:text-white/40 font-light">เวลา: <span className="text-ink dark:text-white">{f.time} น.</span></p>
              </div>
              <button onClick={onClose} className="mt-6 px-8 py-3 rounded-2xl text-sm font-medium text-white dark:text-olive-deep bg-olive-deep dark:bg-gold/90 hover:bg-olive dark:hover:bg-gold transition-all">ปิด</button>
            </div>
          )}

          {step<3&&(
            <div className="flex gap-3 mt-8">
              {step>1&&<button onClick={()=>setStep(step-1)} className="px-6 py-3 rounded-2xl text-sm font-light text-sage dark:text-white/40 border border-gold-pale dark:border-white/10 hover:bg-gold-pale/30 dark:hover:bg-white/5 transition-all">ย้อนกลับ</button>}
              <button onClick={()=>setStep(step+1)} disabled={!ok()}
                className="flex-1 py-3 rounded-2xl text-sm font-medium text-white dark:text-olive-deep bg-olive-deep dark:bg-gold/90 hover:bg-olive dark:hover:bg-gold disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-md">
                {step===2?'ยืนยันนัดหมาย':'ถัดไป'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
