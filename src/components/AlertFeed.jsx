import React, { useState, useEffect } from 'react'
import { ALERTS, NEW_ALERTS, BADGECOLS } from '../data/index'

const p2 = n => String(n).padStart(2, '0')
const nowT = () => { const n = new Date(); return p2(n.getHours()) + ':' + p2(n.getMinutes()) }

export default function AlertFeed() {
  const [alerts, setAlerts] = useState([...ALERTS])
  const [newIdx, setNewIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setAlerts(prev => {
        const a = NEW_ALERTS[newIdx % NEW_ALERTS.length]
        const next = [{...a, t: nowT()}, ...prev].slice(0, 9)
        return next
      })
      setNewIdx(i => i + 1)
    }, 11000)
    return () => clearInterval(t)
  }, [newIdx])

  return (
    <div className="card af-sec">
      <div className="sh">
        실시간 알림 피드
        <span style={{display:'flex',alignItems:'center',gap:'4px',fontSize:'8.5px',color:'var(--rs)',marginLeft:'4px'}}><div className="livdot"></div>실시간 알림</span>
        <span style={{marginLeft:'auto',background:'rgba(0,229,160,.1)',color:'var(--rs)',fontSize:'8px',fontWeight:700,padding:'1px 6px',borderRadius:'4px',border:'1px solid rgba(0,229,160,.2)'}}>● LIVE</span>
      </div>
      <div className="af">
        {alerts.map((a, i) => {
          const bc = BADGECOLS[a.cs] || {bg:'#2A2E38', tx:'#fff'}
          return (
            <div key={i} className={`ai${i===0?' new':''}`}>
              <div className="atime">{a.t || nowT()}</div>
              <span className="abg" style={{background:bc.bg,color:bc.tx}}>{a.ri}</span>
              <div className="acon">
                <div className="asite">{a.site}</div>
                <div className="amsg">{a.msg}</div>
              </div>
              <div className="abtn">조치기록하기</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
