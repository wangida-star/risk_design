import React, { useState } from 'react'
import { SITES } from '../data/index'

const HOURS = ['06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22']

function getCellColor(wbgt, hn) {
  const d = Math.abs(hn - 14)
  const v = wbgt - d * 1.05 + (Math.random() * .4 - .2)
  let col, op
  if (v >= 38) { col = '#FF1744'; op = .9 }
  else if (v >= 35) { col = '#FF4444'; op = .8 }
  else if (v >= 33) { col = '#FF8C42'; op = .75 }
  else if (v >= 31) { col = '#F5C542'; op = .7 }
  else { col = '#00E5A0'; op = .55 }
  const isFuture = hn > 14
  return { col, op: isFuture ? op * .5 : op, wbgt: Math.max(28, v) }
}

export default function Timeline() {
  const [selectedSite, setSelectedSite] = useState('현장별 시보')
  const sites = SITES.slice(0, 5)

  return (
    <div className="card tls">
      <div className="tlhdr">
        <span className="tll">24시간 예보 타임라인</span>
        <select className="ssite-sel" value={selectedSite} onChange={e => setSelectedSite(e.target.value)}>
          <option>현장별 시보</option>
          <option>포스코 포항</option>
          <option>현대제철 당진</option>
          <option>삼성SDI 천안</option>
          <option>LG화학 여수</option>
          <option>SK에너지 울산</option>
        </select>
        <span className="dzone">▣ 14:00~17:00 고위험 시간대</span>
      </div>
      <div className="thl" id="thl" style={{display:'flex',marginLeft:'75px',gap:'2px',padding:'5px 13px 3px'}}>
        {HOURS.map(h => (
          <div key={h} className="thrl">{h}</div>
        ))}
      </div>
      <div className="tg">
        {sites.map(s => (
          <div key={s.id} className="trow">
            <div className="tsn">{s.nm}</div>
            <div className="tcs">
              {HOURS.map(h => {
                const hn = parseInt(h)
                const {col, op, wbgt} = getCellColor(s.wbgt, hn)
                const isCur = hn === 14
                return (
                  <div key={h} className="tc"
                    style={{
                      background: col,
                      opacity: op,
                      outline: isCur ? '1.5px solid rgba(255,255,255,.6)' : 'none',
                      outlineOffset: isCur ? '-1px' : 'unset'
                    }}
                    title={`${h}:00 · WBGT ${wbgt.toFixed(1)}°C`}
                  ></div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
