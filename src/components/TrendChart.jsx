import React, { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

const p2 = n => String(n).padStart(2, '0')

export default function TrendChart() {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)
  const [activeTab, setActiveTab] = React.useState(0)

  useEffect(() => {
    const labels = [], vals = [], fcast = []
    for (let h = 0; h <= 23; h++) {
      labels.push(p2(h) + ':00')
      const v = parseFloat((26 + 14 * Math.exp(-Math.pow(h - 14, 2) / 22)).toFixed(1))
      vals.push(h <= 14 ? v : null)
      fcast.push(h >= 14 ? v : null)
    }

    if (chartRef.current) { chartRef.current.destroy(); chartRef.current = null }
    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {data:vals,borderColor:'#FF8C42',backgroundColor:'rgba(255,140,66,.12)',fill:true,tension:.42,borderWidth:2.5,pointRadius:0,pointHoverRadius:4},
          {data:fcast,borderColor:'rgba(255,140,66,.45)',backgroundColor:'rgba(255,140,66,.04)',fill:true,tension:.42,borderWidth:1.5,borderDash:[5,4],pointRadius:0}
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: {mode:'index',intersect:false},
        plugins: {
          legend: {display:false},
          tooltip: {backgroundColor:'#161920',borderColor:'#252930',borderWidth:1,titleColor:'rgba(255,255,255,.4)',bodyColor:'#FF8C42',padding:8,
            titleFont:{family:'Paperozi',size:9},bodyFont:{family:'Paperozi',size:11,weight:'700'},
            callbacks:{label:c=>c.parsed.y!=null?c.parsed.y.toFixed(1)+'°C':'--'}}
        },
        scales: {
          x: {grid:{color:'rgba(37,41,48,.5)'},border:{color:'#252930'},ticks:{color:'rgba(255,255,255,.18)',font:{family:'Paperozi',size:8},maxTicksLimit:6,maxRotation:0}},
          y: {min:24,max:45,grid:{color:'rgba(37,41,48,.5)'},border:{color:'#252930'},ticks:{color:'rgba(255,255,255,.18)',font:{family:'Paperozi',size:8},callback:v=>v+'°'}}
        }
      },
      plugins: [{
        id: 'thr',
        beforeDraw(ch) {
          if (!ch.chartArea) return
          const {ctx} = ch
          const {left, right} = ch.chartArea
          const y = ch.scales.y
          if (!y) return
          ;[{v:31,c:'rgba(245,197,66,.5)',l:'관심'},{v:33,c:'rgba(255,140,66,.5)',l:'주의'},{v:35,c:'rgba(255,68,68,.6)',l:'경고'},{v:38,c:'rgba(255,23,68,.8)',l:'위험'}].forEach(t => {
            const yp = y.getPixelForValue(t.v)
            ctx.save(); ctx.strokeStyle=t.c; ctx.lineWidth=.8; ctx.setLineDash([4,4])
            ctx.beginPath(); ctx.moveTo(left,yp); ctx.lineTo(right,yp); ctx.stroke()
            ctx.fillStyle=t.c; ctx.font='7.5px Paperozi'; ctx.textAlign='right'
            ctx.fillText(t.l,right,yp-2); ctx.restore()
          })
          try {
            const xp = ch.scales.x.getPixelForValue('14:00')
            const yp2 = y.getPixelForValue(41.2)
            ctx.save(); ctx.fillStyle='rgba(255,23,68,.8)'; ctx.font='bold 8px sans-serif'
            ctx.textAlign='left'; ctx.fillText('오늘 최고 41.2°C (14:20)',xp+4,yp2-5)
            ctx.beginPath(); ctx.arc(xp,yp2,3,0,Math.PI*2); ctx.fillStyle='#FF1744'; ctx.fill()
            ctx.restore()
          } catch(e) {}
        }
      }]
    })
    return () => { chartRef.current?.destroy() }
  }, [])

  const tabs = ['오늘','주간','월간']
  return (
    <div className="card trnd">
      <div className="trndh">
        <div className="trndtitle">체감온도 트렌드</div>
        <div style={{fontSize:'8.5px',color:'rgba(255,255,255,.35)',fontFamily:'var(--fm)'}}>오늘 전국 평균 체감온도 추이</div>
        <div className="pills" style={{marginLeft:'8px'}}>
          {tabs.map((t, i) => (
            <div key={i} className={`pill${activeTab===i?' on':''}`} style={{fontSize:'8px',padding:'2px 8px'}} onClick={() => setActiveTab(i)}>{t}</div>
          ))}
        </div>
      </div>
      <div className="cw"><canvas ref={canvasRef}></canvas></div>
    </div>
  )
}
