import React, { useEffect, useState } from 'react'
import { SITES, RC } from '../data/index'

export default function Top5Sites() {
  const [animated, setAnimated] = useState(false)
  const top = [...SITES].sort((a, b) => b.wbgt - a.wbgt).slice(0, 5)
  const mx = top[0].wbgt
  const totalW = top.reduce((a, s) => a + s.w, 0)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 800)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="card t5s">
      <div className="t5hdr">
        <div className="t5title">위험 현장 TOP 5</div>
        <div className="t5wc"><span style={{fontFamily:'var(--fm)',color:'var(--rw)',fontSize:'8.5px'}}>근로자 {totalW.toLocaleString()}명</span></div>
      </div>
      <div style={{fontSize:'8.5px',color:'rgba(255,255,255,.25)',padding:'0 12px 5px',fontFamily:'var(--fm)'}}>오늘 위험도 TOP 5</div>
      <div className="t5b">
        {top.map(s => (
          <div key={s.id} className="t5i">
            <div className="t5n" title={s.nm}>{s.nm}</div>
            <div className="t5tr">
              <div className="t5f" style={{
                width: animated ? `${(s.wbgt / mx * 100).toFixed(0)}%` : '0%',
                background: `linear-gradient(90deg,${RC[s.ri]},${RC[s.ri]}88)`,
                transition: 'width 1.2s cubic-bezier(.34,1.1,.64,1)'
              }}></div>
            </div>
            <div className="t5v" style={{color:RC[s.ri]}}>{s.wbgt}°</div>
          </div>
        ))}
      </div>
    </div>
  )
}
