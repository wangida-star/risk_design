import React from 'react'

export default function Recommendations() {
  return (
    <div className="card recs">
      <div className="recs-inner">
        <div className="rh">오늘의 작업 권고 <span style={{fontSize:'8px',color:'rgba(255,255,255,.25)'}}>AI 작업 권고</span></div>
        <div className="rc cr">
          <div className="rt" style={{color:'var(--rc)'}}>● Critical — 작업 중단</div>
          <div className="rm">기상청 폭염 특보 발령. 체감온도 38°C 이상 현장은 외부 작업을 즉시 중단하고 그늘 및 냉방 시설로 대피 조치하십시오.</div>
        </div>
        <div className="rc cw">
          <div className="rt" style={{color:'var(--rw)'}}>◐ Warning — 단축 작업</div>
          <div className="rm">체감온도 35~38°C 구간 현장은 작업 시간을 단축하고 15분 간격 수분 공급 및 그늘 휴식을 실시하십시오.</div>
        </div>
        <div className="rc cn">
          <div className="rt" style={{color:'var(--rn)'}}>● Caution — 주의 모니터링</div>
          <div className="rm">체감온도 33~35°C 구간은 30분 간격 온도 모니터링을 시행하고 이상 징후 발생 시 즉각 보고하십시오.</div>
        </div>
      </div>
    </div>
  )
}
