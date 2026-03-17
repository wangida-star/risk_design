import React, { useState, useRef, useEffect, useMemo } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { SITES, RC } from '../data/index'

function makeDivIcon(site) {
  const c = RC[site.ri]
  const isWarn = site.ri === '위험'
  const isPulse = site.ri === '위험' || site.ri === '경고'
  const sz = Math.max(14, Math.min(24, 12 + site.w / 25))
  const total = sz + 26
  const label = site.nm.split(' ').slice(-1)[0]

  const pulse1 = isPulse
    ? `<div style="position:absolute;width:${sz + 10}px;height:${sz + 10}px;border-radius:50%;background:${c};opacity:.25;top:50%;left:50%;transform:translate(-50%,-50%);animation:mkpulse ${isWarn ? '1.3' : '1.9'}s ease-out infinite;"></div>` : ''
  const pulse2 = isWarn
    ? `<div style="position:absolute;width:${sz + 22}px;height:${sz + 22}px;border-radius:50%;background:${c};opacity:.1;top:50%;left:50%;transform:translate(-50%,-50%);animation:mkpulse 1.3s ease-out infinite .3s;"></div>` : ''

  return L.divIcon({
    className: '',
    html: `<div style="position:relative;width:${total}px;height:${total}px;display:flex;align-items:center;justify-content:center;">
      ${pulse1}${pulse2}
      <div style="width:${sz}px;height:${sz}px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;position:relative;border:2px solid rgba(255,255,255,.3);box-shadow:0 0 ${isWarn ? 14 : 8}px ${c}88;font-size:9px;font-weight:800;color:${site.ri === '관심' ? '#000' : '#fff'};">${site.ri === '위험' ? '!' : ''}</div>
      <div style="position:absolute;top:calc(50% + ${sz / 2 + 4}px);left:50%;transform:translateX(-50%);white-space:nowrap;font-size:8px;font-weight:600;color:rgba(255,255,255,.9);text-shadow:0 1px 4px #000,0 0 8px #000;background:rgba(0,0,0,.55);padding:1px 5px;border-radius:3px;">${label}</div>
    </div>`,
    iconSize: [total, total],
    iconAnchor: [total / 2, total / 2],
  })
}

function SitePopup({ site, onClose }) {
  const c = RC[site.ri]
  const isHighRisk = site.ri === '위험' || site.ri === '경고'
  const sparkRef = useRef(null)

  useEffect(() => {
    const cv = sparkRef.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    const w = cv.width, h = cv.height
    const trend = Array.from({ length: 8 }, (_, i) =>
      Math.max(28, site.wbgt - Math.abs(i - 6) * 1.2 + (Math.random() * .8 - .4))
    )
    const mn = Math.min(...trend) - 2, mx = Math.max(...trend) + 2
    ctx.clearRect(0, 0, w, h)
    const pts = trend.map((v, i) => [i / (trend.length - 1) * w, h - (v - mn) / (mx - mn) * h])
    ctx.beginPath(); ctx.moveTo(pts[0][0], h)
    pts.forEach(pt => ctx.lineTo(pt[0], pt[1]))
    ctx.lineTo(pts[pts.length - 1][0], h); ctx.closePath()
    const grd = ctx.createLinearGradient(0, 0, 0, h)
    grd.addColorStop(0, 'rgba(255,140,66,.3)'); grd.addColorStop(1, 'rgba(255,140,66,.02)')
    ctx.fillStyle = grd; ctx.fill()
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1])
    pts.forEach(pt => ctx.lineTo(pt[0], pt[1]))
    ctx.strokeStyle = '#FF8C42'; ctx.lineWidth = 1.5; ctx.stroke()
  }, [site])

  return (
    <div style={{ position: 'absolute', top: '12px', right: '12px', background: '#0F1117', border: '1px solid rgba(255,255,255,.12)', borderRadius: '12px', padding: '14px', width: '230px', zIndex: 1000, boxShadow: '0 16px 48px rgba(0,0,0,.8)', animation: 'popIn .2s ease-out' }}>
      <div className="sptop">
        <div>
          <span className="spbadge" style={{ background: c, color: site.ri === '관심' ? '#000' : '#fff' }}>{site.ri} 등급</span>
          <div className="spname">{site.nm}</div>
          <div className="spco">{site.co} · {site.ct}</div>
        </div>
        <div className="spcls" onClick={onClose}>✕</div>
      </div>
      <div style={{ fontSize: '8.5px', color: 'rgba(255,255,255,.38)', marginBottom: '7px' }}>
        최고기온 {(site.wbgt - 3).toFixed(0)}°C / 습도 72% / 체감 {site.wbgt}°C
      </div>
      <div className="spgrid">
        <div className="spstat"><div className="spsv" style={{ color: 'var(--rw)' }}>{(site.wbgt - 3).toFixed(0)}°</div><div className="spsn">기온</div></div>
        <div className="spstat"><div className="spsv" style={{ color: 'var(--rn)' }}>72%</div><div className="spsn">습도</div></div>
        <div className="spstat"><div className="spsv" style={{ color: c }}>{site.wbgt}°</div><div className="spsn">WBGT</div></div>
        <div className="spstat" style={{ gridColumn: 'span 3' }}>
          <div style={{ fontSize: '8px', color: 'rgba(255,255,255,.35)' }}>근로자</div>
          <div className="spsv" style={{ fontSize: '11px', color: 'rgba(255,255,255,.7)' }}>{site.w}명 작업 중</div>
        </div>
      </div>
      <div className="spchart"><canvas ref={sparkRef} width="200" height="48"></canvas></div>
      <div className="spchecks">
        <div style={{ fontSize: '8px', color: 'rgba(255,255,255,.3)', marginBottom: '4px', fontWeight: 700 }}>오늘의 작업 보고</div>
        {isHighRisk ? (
          <>
            <div className="spchk"><div className="spci" style={{ background: '#00E5A0', color: '#000' }}>✓</div><span>{site.st === '작업중단' ? '14:00 외부작업 전면 중단 조치' : '단축 작업 시행 중'}</span></div>
            <div className="spchk"><div className="spci" style={{ background: '#00E5A0', color: '#000' }}>✓</div><span>15분 간격 수분 공급 실시</span></div>
            <div className="spchk"><div className="spci" style={{ background: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.4)' }}>○</div><span style={{ color: 'rgba(255,255,255,.38)' }}>관리자 현장 순회 예정 (15:00)</span></div>
          </>
        ) : (
          <>
            <div className="spchk"><div className="spci" style={{ background: '#00E5A0', color: '#000' }}>✓</div><span>정상 운영 중 · 이상 없음</span></div>
            <div className="spchk"><div className="spci" style={{ background: 'rgba(245,197,66,.2)', color: '#F5C542' }}>!</div><span style={{ color: 'rgba(255,255,255,.55)' }}>10분 간격 온도 모니터링</span></div>
          </>
        )}
      </div>
      <div className="spacts">
        <div className="spact" onClick={onClose}>알림 발송</div>
        <div className="spact" onClick={onClose}>작업중단 기록</div>
        <div className="spact main" onClick={onClose}>리포트 보기</div>
      </div>
    </div>
  )
}

export default function KoreaMap() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeTime, setActiveTime] = useState(0)
  const [popup, setPopup] = useState(null)
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const layersRef = useRef([])
  const totalWorkers = SITES.reduce((a, s) => a + s.w, 0)

  const filters = ['all', '제조', '건설', '물류']
  const filterLabels = ['전체 현장', '제조업', '건설', '물류']
  const timeLabels = ['현재', '예보 +3H', '예보 +6H']

  // 지도 초기화 (한 번만)
  useEffect(() => {
    if (mapInstanceRef.current) return
    const map = L.map(mapRef.current, {
      center: [36.5, 127.8],
      zoom: 7,
      zoomControl: false,
      attributionControl: false,
    })
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)
    mapInstanceRef.current = map
    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  // 필터 변경 시 마커/히트 레이어 재렌더
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    // 기존 레이어 제거
    layersRef.current.forEach(l => l.remove())
    layersRef.current = []

    const filteredSites = activeFilter === 'all' ? SITES : SITES.filter(s => s.ty === activeFilter)

    filteredSites.forEach(site => {
      const c = RC[site.ri]
      const opacity = site.ri === '위험' ? 0.22 : site.ri === '경고' ? 0.15 : site.ri === '주의' ? 0.09 : 0.05

      // 히트 오버레이
      const circle = L.circle([site.lat, site.lng], {
        radius: 30000 + site.w * 60,
        color: 'transparent',
        fillColor: c,
        fillOpacity: opacity,
      }).addTo(map)

      // 마커
      const marker = L.marker([site.lat, site.lng], { icon: makeDivIcon(site) })
        .addTo(map)
        .on('click', () => setPopup(site))

      layersRef.current.push(circle, marker)
    })
  }, [activeFilter, mapInstanceRef.current])

  return (
    <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0 }}>
      <div className="mh">
        <div className="mh-title">
          <div className="mht">전국 폭염 히트맵</div>
          <div className="mhs">KOREA HEATMAP · OpenStreetMap</div>
        </div>
        <div className="pills" style={{ marginLeft: 'auto' }}>
          {filters.map((f, i) => (
            <div key={f} className={`pill${activeFilter === f ? ' on' : ''}`} onClick={() => setActiveFilter(f)}>{filterLabels[i]}</div>
          ))}
        </div>
        <div className="pills">
          {timeLabels.map((l, i) => (
            <div key={i} className={`pill${activeTime === i ? ' on' : ''}`} onClick={() => setActiveTime(i)}>{l}</div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', borderRadius: '0 0 12px 12px' }}>
        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />

        {popup && <SitePopup site={popup} onClose={() => setPopup(null)} />}

        <div className="mleg">
          <div className="mleg-t">HEATMAP LEGEND</div>
          <div className="lgbar"></div>
          <div className="lgmarks">
            <span className="lgm">안전</span>
            <span className="lgm">관심31°</span>
            <span className="lgm">주의33°</span>
            <span className="lgm">경고35°</span>
            <span className="lgm">위험38°</span>
          </div>
        </div>

        <div className="wkbadge">
          <div style={{ fontSize: '8.5px', color: 'rgba(255,255,255,.3)', marginBottom: '2px' }}>야외 작업 근로자</div>
          <div style={{ fontFamily: 'var(--fm)', fontSize: '18px', fontWeight: 700, color: 'var(--rw)' }}>{totalWorkers.toLocaleString()}</div>
          <div style={{ fontSize: '7.5px', color: 'rgba(255,255,255,.2)' }}>명 실시간 모니터링</div>
        </div>
      </div>
    </div>
  )
}
