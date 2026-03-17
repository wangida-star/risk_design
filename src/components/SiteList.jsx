import React, { useState } from 'react'
import { SITES, RC, BC } from '../data/index'

export default function SiteList() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(1)

  const sorted = [...SITES].sort((a, b) => b.wbgt - a.wbgt)
  const filtered = sorted.filter(s =>
    s.nm.toLowerCase().includes(query.toLowerCase()) ||
    s.ct.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="card sls">
      <div className="sh">
        현장 목록 <span style={{fontSize:'9px',fontFamily:'var(--fm)',color:'rgba(255,255,255,.22)'}}>SITE LIST</span>
        <span style={{marginLeft:'auto',fontFamily:'var(--fm)',fontSize:'8.5px',color:'var(--blue)'}}>47</span>
      </div>
      <div className="slhdr">
        <input
          className="srch"
          type="text"
          placeholder="현장 검색..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <div className="ssort">Sort lot ↓</div>
      </div>
      <div className="sl">
        {filtered.map((s) => {
          const c = RC[s.ri]
          const bc = BC[s.ri]
          const bgStyle = bc.bg.startsWith('rgba')
            ? { background: bc.bg, color: bc.txc }
            : { background: bc.bg, color: bc.tx }
          return (
            <div
              key={s.id}
              className={`si${selectedId === s.id ? ' on' : ''}`}
              onClick={() => setSelectedId(s.id)}
            >
              <div className="sbar" style={{background:c, boxShadow: s.ri==='위험' ? `0 0 4px ${c}` : 'none'}}></div>
              <div className="sinf">
                <div className="sn">{s.nm}</div>
                <div className="sloc">{s.ct} · {s.ty}</div>
              </div>
              <span className="sbadge" style={bgStyle}>{s.ri}</span>
              <div className="swbgt" style={{color:c}}>{s.wbgt}°</div>
              <div className="sarr">→</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
