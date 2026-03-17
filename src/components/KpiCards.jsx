import React, { useRef, useEffect, useState } from 'react'

function drawDonut(canvas) {
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const data = [7, 8, 12, 15, 5]
  const cols = ['#FF1744', '#FF8C42', '#F5C542', '#00E5A0', '#2A2E38']
  const tot = data.reduce((a, b) => a + b, 0)
  let sa = -Math.PI * 0.5
  data.forEach((v, i) => {
    const a = v / tot * Math.PI * 2
    ctx.beginPath(); ctx.moveTo(33, 33); ctx.arc(33, 33, 30, sa, sa + a); ctx.closePath()
    ctx.fillStyle = cols[i]; ctx.fill(); sa += a
  })
  ctx.beginPath(); ctx.arc(33, 33, 21, 0, Math.PI * 2)
  ctx.fillStyle = '#0F1117'; ctx.fill()
}

function drawGauge(canvas, val, max) {
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, 72, 72)
  const cx = 36, cy = 42, r = 28
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI * 2)
  ctx.strokeStyle = '#1E2128'; ctx.lineWidth = 5.5; ctx.lineCap = 'round'; ctx.stroke()
  const endA = Math.PI + val / max * Math.PI
  const grad = ctx.createLinearGradient(cx - r, cy, cx + r, cy)
  grad.addColorStop(0, '#F5C542'); grad.addColorStop(.5, '#FF8C42'); grad.addColorStop(1, '#FF1744')
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, endA)
  ctx.strokeStyle = grad; ctx.lineWidth = 5.5; ctx.lineCap = 'round'; ctx.stroke()
  ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.font = 'bold 13px Paperozi,sans-serif'
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(val, cx, cy - 4)
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.font = '8px Paperozi,sans-serif'
  ctx.fillText('/100', cx, cy + 7)
}

function drawBars(canvas) {
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const data = [4, 6, 8, 9, 11, 14, 12]
  const bw = 12, gap = 4, ox = 2, oy = 2
  const mx = Math.max(...data)
  data.forEach((v, i) => {
    const h = (v / mx) * (canvas.height - 10)
    const x = ox + i * (bw + gap)
    const y = canvas.height - h - oy
    const g = ctx.createLinearGradient(x, y, x, canvas.height)
    g.addColorStop(0, i === 6 ? '#FF1744' : '#FF8C42')
    g.addColorStop(1, 'rgba(255,140,66,.1)')
    ctx.fillStyle = g
    ctx.beginPath(); ctx.roundRect(x, y, bw, h, 2); ctx.fill()
  })
}

export default function KpiCards() {
  const donutRef = useRef(null)
  const gaugeRef = useRef(null)
  const barchartRef = useRef(null)
  const [k1, setK1] = useState(0)
  const [k2, setK2] = useState(0)
  const [k4, setK4] = useState('0%')
  const [thermoWidth, setThermoWidth] = useState('0%')
  const [ringOffset, setRingOffset] = useState(144.5)
  const [ringPct, setRingPct] = useState('0%')

  useEffect(() => {
    drawDonut(donutRef.current)
    drawGauge(gaugeRef.current, 82, 100)
    drawBars(barchartRef.current)

    const timer = setTimeout(() => {
      // count-up k1
      countUp(setK1, 7, 900)
      // count-up k2
      countUpFloat(setK2, 37.4, 1100, 1)
      // count-up k4
      countUpFloat(null, 94.7, 1100, 1, v => setK4(v.toFixed(1) + '%'))
      // thermo
      const pct = ((37.4 - 28) / (44 - 28) * 100).toFixed(0)
      setThermoWidth(pct + '%')
      // ring
      setTimeout(() => {
        const circ = 144.5
        setRingOffset((circ - 94.7 / 100 * circ))
        setRingPct('95%')
      }, 900)
    }, 350)
    return () => clearTimeout(timer)
  }, [])

  function countUp(setter, target, dur) {
    const s = performance.now()
    const frame = (t) => {
      const progress = Math.min((t - s) / dur, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setter(Math.round(target * ease))
      if (progress < 1) requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  }

  function countUpFloat(setter, target, dur, dec, cb) {
    const s = performance.now()
    const frame = (t) => {
      const progress = Math.min((t - s) / dur, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      const v = target * ease
      if (setter) setter(v.toFixed(dec))
      if (cb) cb(v)
      if (progress < 1) requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  }

  const thermoLeft = parseFloat(thermoWidth) + '%'

  return (
    <div className="card" style={{flexShrink:0}}>
      <div className="kpis">

        {/* KPI 1: 현재 위험 현장 */}
        <div className="kc cr">
          <div className="krow">
            <div style={{flex:1}}>
              <div className="klb">현재 위험 현장</div>
              <div className="kv cr">{k1}</div>
              <div className="ksub">전체 47개 현장 중 반영</div>
              <div className="rl">
                <div className="rrow"><div className="rdot" style={{background:'#FF1744'}}></div><span style={{color:'rgba(255,255,255,.38)'}}>위험 빨강</span><span style={{marginLeft:'auto',fontFamily:'var(--fm)',fontSize:'8px',color:'#FF1744'}}>7</span></div>
                <div className="rrow"><div className="rdot" style={{background:'#FF8C42'}}></div><span style={{color:'rgba(255,255,255,.38)'}}>경고 주황</span><span style={{marginLeft:'auto',fontFamily:'var(--fm)',fontSize:'8px',color:'#FF8C42'}}>8</span></div>
                <div className="rrow"><div className="rdot" style={{background:'#F5C542'}}></div><span style={{color:'rgba(255,255,255,.38)'}}>주의 노랑</span><span style={{marginLeft:'auto',fontFamily:'var(--fm)',fontSize:'8px',color:'#F5C542'}}>12</span></div>
                <div className="rrow"><div className="rdot" style={{background:'#00E5A0'}}></div><span style={{color:'rgba(255,255,255,.38)'}}>관심 초록</span><span style={{marginLeft:'auto',fontFamily:'var(--fm)',fontSize:'8px',color:'#00E5A0'}}>15</span></div>
              </div>
            </div>
            <canvas ref={donutRef} width="66" height="66"></canvas>
          </div>
        </div>

        {/* KPI 2: 실시간 평균 체감온도 */}
        <div className="kc cw">
          <div className="klb">실시간 평균 체감온도</div>
          <div style={{display:'flex',alignItems:'baseline',gap:'4px'}}>
            <div className="kv cw">{k2}</div><span style={{fontSize:'16px',color:'var(--rw)',fontWeight:600}}>°C</span>
          </div>
          <div className="ksub">전국 현장 평균 체감온도 (WBGT)</div>
          <div className="ttrack" style={{marginTop:'7px',position:'relative'}}>
            <div className="tfill" style={{width:thermoWidth}}></div>
            <div className="ttick" style={{left:thermoLeft,background:'rgba(255,255,255,.8)'}}></div>
          </div>
          <div className="tmarks">
            <span className="tm" style={{color:'#F5C542'}}>28°</span>
            <span className="tm" style={{color:'#FF8C42'}}>35°</span>
            <span className="tm" style={{color:'#FF1744'}}>44°</span>
          </div>
        </div>

        {/* KPI 3: 온열질환 리스크 지수 */}
        <div className="kc cn">
          <div className="klb">오늘 온열질환 리스크 지수</div>
          <div className="krow" style={{alignItems:'flex-start'}}>
            <div style={{flex:1}}>
              <div style={{display:'inline-flex',alignItems:'center',gap:'5px',marginBottom:'5px'}}>
                <span style={{background:'#FF4444',color:'#fff',fontSize:'9px',fontWeight:800,padding:'2px 9px',borderRadius:'12px'}}>HIGH</span>
              </div>
              <div style={{display:'flex',gap:'8px',flexWrap:'wrap',marginBottom:'5px'}}>
                <div><div className="ksub">최고기온</div><div style={{fontFamily:'var(--fm)',fontSize:'11px',fontWeight:700,color:'#FF8C42'}}>38°C</div></div>
                <div><div className="ksub">습도</div><div style={{fontFamily:'var(--fm)',fontSize:'11px',fontWeight:700,color:'#FF8C42'}}>72%</div></div>
                <div><div className="ksub">체감</div><div style={{fontFamily:'var(--fm)',fontSize:'11px',fontWeight:700,color:'#FF4444'}}>41°C</div></div>
              </div>
              <canvas ref={barchartRef} width="110" height="40"></canvas>
              <div style={{fontSize:'7.5px',color:'rgba(255,255,255,.22)',marginTop:'1px',textAlign:'right'}}>Date + count</div>
            </div>
            <canvas ref={gaugeRef} width="72" height="72" style={{flexShrink:0,marginTop:'4px'}}></canvas>
          </div>
        </div>

        {/* KPI 4: 법정기록 완료율 */}
        <div className="kc cs">
          <div className="krow">
            <div style={{flex:1}}>
              <div className="klb">법정기록 완료율</div>
              <div className="kv cs">{k4}</div>
              <div className="ksub">오늘 폭염 작업 기록 완료율</div>
              <div className="ksub" style={{marginTop:'2px'}}>47개 현장 중 44개 기록 완료</div>
              <div className="lbtn">3개 미완료 현장 보기 →</div>
            </div>
            <div className="cprog">
              <svg width="58" height="58" viewBox="0 0 58 58">
                <circle cx="29" cy="29" r="23" fill="none" stroke="#1E2128" strokeWidth="5.5"/>
                <circle cx="29" cy="29" r="23" fill="none" stroke="url(#ringGrad)" strokeWidth="5.5"
                  strokeDasharray="144.5" strokeDashoffset={ringOffset} strokeLinecap="round"
                  style={{transition:'stroke-dashoffset 1.8s cubic-bezier(.34,1.1,.64,1)'}}/>
                <defs>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00E5A0"/>
                    <stop offset="100%" stopColor="#00B4FF"/>
                  </linearGradient>
                </defs>
              </svg>
              <div className="cpc">
                <div style={{fontFamily:'var(--fm)',fontSize:'10px',fontWeight:700,color:'#00E5A0'}}>{ringPct}</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
