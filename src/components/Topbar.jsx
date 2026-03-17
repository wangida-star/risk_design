import React, { useState, useEffect } from 'react'

const DAYS = ['SUN','MON','TUE','WED','THU','FRI','SAT']
const p2 = n => String(n).padStart(2,'0')

export default function Topbar() {
  const [time, setTime] = useState(new Date())
  const [activeTab, setActiveTab] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const dateStr = `${time.getFullYear()}.${p2(time.getMonth()+1)}.${p2(time.getDate())} ${DAYS[time.getDay()]}`
  const timeStr = `${p2(time.getHours())}:${p2(time.getMinutes())}:${p2(time.getSeconds())}`

  const tabs = [
    { label: '전사 현황' },
    { label: '현장 관리', badge: '0.5', badgeBlue: true },
    { label: '컴플라이언스', badge: '법정기록' },
  ]

  return (
    <div className="topbar">
      <div className="logo">
        <div className="logo-m">CRMaaS</div>
        <div className="logo-s">폭염 리스크 관리 플랫폼</div>
      </div>
      <div className="nav">
        {tabs.map((tab, i) => (
          <div key={i} className={`ntab${activeTab === i ? ' on' : ''}`} onClick={() => setActiveTab(i)}>
            {tab.label}
            {tab.badge && tab.badgeBlue && (
              <span style={{background:'rgba(0,180,255,.12)',color:'var(--blue)',fontSize:'7.5px',padding:'1px 5px',borderRadius:'4px',verticalAlign:'middle',marginLeft:'4px'}}>{tab.badge}</span>
            )}
            {tab.badge && !tab.badgeBlue && (
              <span className="nbadge">{tab.badge}</span>
            )}
          </div>
        ))}
      </div>
      <div className="tbr">
        <div className="clkwrap">
          <div className="clkdate">{dateStr}</div>
          <div className="clktime">{timeStr}</div>
        </div>
        <div className="wbox">
          <span style={{fontSize:'11px',color:'#FF6B6B'}}>🌡</span>
          <span className="wtemp">38.2°C</span>
          <span className="wbadge">위험</span>
        </div>
        <div className="bico">🔔<div className="bdot"></div></div>
        <div className="uavt">KW</div>
      </div>
    </div>
  )
}
