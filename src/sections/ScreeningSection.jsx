import { useState } from 'react'
import { ShieldCheck, AlertTriangle, CheckCircle2, XCircle, Info, RotateCcw } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const skinP = ['สิวอักเสบ','สิวอุดตัน','ฝ้า','กระ','จุดด่างดำ','หลุมสิว','แผลเป็น','ริ้วรอย','ผิวหมองคล้ำ','รูขุมขนกว้าง','ผิวแพ้ง่าย','ผิวแห้งเสีย']
const risks = [
  {id:'cancer',l:'เคยมีประวัติโรคมะเร็งทุกชนิด',c:true,r:'Stem Cell อาจกระตุ้นการแบ่งตัวของเซลล์มะเร็ง'},
  {id:'infection',l:'มีภาวะติดเชื้อในกระแสเลือด',c:true,r:'ต้องรักษาอาการติดเชื้อให้หายขาดก่อน'},
  {id:'sle',l:'โรคพุ่มพวง (SLE) / โรคภูมิแพ้ตัวเอง',c:false,r:'ต้องอยู่ในการดูแลของแพทย์เฉพาะทาง'},
  {id:'pregnant',l:'สตรีมีครรภ์หรือให้นมบุตร',c:true,r:'ข้อห้ามมาตรฐานเพื่อความปลอดภัยของบุตร'},
  {id:'allergy',l:'มีประวัติแพ้ยา / แพ้อาหารรุนแรง',c:false,r:'ป้องกันการแพ้สารละลายที่ใช้เลี้ยงเซลล์'},
]
const res = {
  ok:{icon:CheckCircle2,bg:'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-700',ic:'text-emerald-500',tc:'text-emerald-700 dark:text-emerald-400',ti:'พร้อมรับบริการ',d:'จากข้อมูลเบื้องต้น คุณสามารถนัดหมายปรึกษาแพทย์ได้',b:'นัดหมายปรึกษาแพทย์',bb:'bg-emerald-500 hover:bg-emerald-600'},
  eval:{icon:AlertTriangle,bg:'bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-700',ic:'text-amber-500',tc:'text-amber-700 dark:text-amber-400',ti:'ต้องประเมินเพิ่มเติม',d:'คุณมีภาวะสุขภาพที่ต้องได้รับการประเมินจากแพทย์เฉพาะทางก่อน',b:'นัดพบแพทย์เฉพาะทาง',bb:'bg-amber-500 hover:bg-amber-600'},
  ref:{icon:XCircle,bg:'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-700',ic:'text-red-500',tc:'text-red-700 dark:text-red-400',ti:'แนะนำพบแพทย์ทันที',d:'คุณมีข้อห้ามในการรับบริการ Stem Cell กรุณาปรึกษาแพทย์',b:'ติดต่อคลินิก',bb:'bg-red-500 hover:bg-red-600'},
}

export default function ScreeningSection() {
  const [probs,setProbs]=useState([])
  const [sel,setSel]=useState([])
  const [show,setShow]=useState(false)
  const ref=useScrollReveal()
  const tP=p=>{setProbs(v=>v.includes(p)?v.filter(x=>x!==p):[...v,p]);setShow(false)}
  const tR=id=>{setSel(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);setShow(false)}
  const reset=()=>{setProbs([]);setSel([]);setShow(false)}
  const getR=()=>{if(sel.some(id=>risks.find(r=>r.id===id)?.c))return'ref';if(sel.some(id=>!risks.find(r=>r.id===id)?.c))return'eval';return'ok'}
  const rv=res[getR()]

  return (
    <section id="screening" className="py-28 bg-white dark:bg-[#1A1A17] transition-colors duration-500" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="anim-up text-gold text-xs font-light tracking-[0.25em] uppercase">Pre-Screening</span>
          <h2 className="anim-up d1 text-3xl md:text-4xl font-semibold text-ink dark:text-white mt-4 relative gold-line gold-line-c">คัดกรองสุขภาพเบื้องต้น</h2>
          <p className="anim-up d2 text-sage dark:text-white/45 font-light mt-6 max-w-xl mx-auto">ประเมินความพร้อมก่อนรับบริการ Regenerative Medicine</p>
        </div>

        <div className="anim-up d3 bg-warm dark:bg-white/[0.03] rounded-[32px] p-8 md:p-10 border border-gold-pale dark:border-white/5">
          <div className="flex items-start gap-3 bg-gold-pale/50 dark:bg-gold/5 rounded-2xl p-4 mb-8">
            <Info size={18} className="text-gold-dark dark:text-gold flex-shrink-0 mt-0.5" />
            <p className="text-xs text-sage dark:text-white/40 font-light leading-relaxed">การคัดกรองนี้เป็นเพียงการประเมินเบื้องต้น ไม่ใช่การวินิจฉัยโรค</p>
          </div>

          <div className="mb-8">
            <h3 className="text-base font-medium text-ink dark:text-white mb-4">ปัญหาผิวที่ต้องการดูแล</h3>
            <div className="flex flex-wrap gap-2">
              {skinP.map(p=>(
                <button key={p} onClick={()=>tP(p)} className={`px-4 py-2 rounded-full text-sm font-light transition-all duration-300 ${probs.includes(p)?'bg-olive-deep dark:bg-gold/90 text-white dark:text-olive-deep shadow-md':'bg-white dark:bg-white/5 text-sage dark:text-white/50 border border-gold-pale dark:border-white/10 hover:border-gold dark:hover:border-gold/40'}`}>{p}</button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-base font-medium text-ink dark:text-white mb-4">ภาวะสุขภาพ / ข้อห้าม</h3>
            <div className="space-y-3">
              {risks.map(rc=>(
                <button key={rc.id} onClick={()=>tR(rc.id)} className={`w-full flex items-start gap-4 p-4 rounded-2xl text-left transition-all duration-300 ${sel.includes(rc.id)?rc.c?'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700':'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700':'bg-white dark:bg-white/[0.03] border border-transparent hover:border-gold-pale dark:hover:border-white/10'}`}>
                  <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${sel.includes(rc.id)?rc.c?'bg-red-500 border-red-500':'bg-amber-500 border-amber-500':'border-sage/30 dark:border-white/20'}`}>
                    {sel.includes(rc.id)&&<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                  <div className="flex-1">
                    <span className={`text-sm font-light ${sel.includes(rc.id)?rc.c?'text-red-700 dark:text-red-400':'text-amber-700 dark:text-amber-400':'text-ink dark:text-white/70'}`}>{rc.l}</span>
                    <p className={`text-[11px] font-light mt-0.5 ${sel.includes(rc.id)?rc.c?'text-red-500 dark:text-red-400/70':'text-amber-500 dark:text-amber-400/70':'text-sage dark:text-white/35'}`}>{rc.r}</p>
                  </div>
                  {rc.c&&<span className="text-[10px] text-red-400 font-light bg-red-100 dark:bg-red-900/30 px-2.5 py-1 rounded-full flex-shrink-0">ข้อห้าม</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={()=>setShow(true)} disabled={probs.length===0}
              className="flex-1 py-3.5 rounded-2xl text-sm font-medium text-white bg-olive-deep dark:bg-gold/90 dark:text-olive-deep hover:bg-olive dark:hover:bg-gold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md">
              ประเมินผลเบื้องต้น
            </button>
            <button onClick={reset} className="px-4 py-3.5 rounded-2xl text-sage dark:text-white/40 border border-gold-pale dark:border-white/10 hover:bg-gold-pale/30 dark:hover:bg-white/5 transition-all">
              <RotateCcw size={16} />
            </button>
          </div>

          {show&&(
            <div className={`mt-6 rounded-2xl p-6 border-2 ${rv.bg} transition-all`}>
              <div className="flex items-center gap-3 mb-3">
                <rv.icon size={28} className={rv.ic} />
                <h3 className={`text-lg font-semibold ${rv.tc}`}>{rv.ti}</h3>
              </div>
              <p className={`text-sm font-light leading-relaxed mb-5 ${rv.tc}`}>{rv.d}</p>
              <button className={`w-full py-3 rounded-xl text-sm font-medium text-white transition-all ${rv.bb}`}>{rv.b}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
