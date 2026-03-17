import React from 'react'
import Topbar from './components/Topbar'
import KpiCards from './components/KpiCards'
import SiteList from './components/SiteList'
import KoreaMap from './components/KoreaMap'
import AlertFeed from './components/AlertFeed'
import Top5Sites from './components/Top5Sites'
import TrendChart from './components/TrendChart'
import Timeline from './components/Timeline'
import Recommendations from './components/Recommendations'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: '#ff6b6b', background: '#111', padding: '20px', fontFamily: 'monospace', whiteSpace: 'pre-wrap', fontSize: '13px', border: '2px solid #ff1744', margin: '4px', borderRadius: '8px' }}>
          <strong style={{color:'#ff1744'}}>🔴 {this.props.name} 오류:</strong>{'\n'}
          {this.state.error?.message}
        </div>
      )
    }
    return this.props.children
  }
}

function W({ n, children }) {
  return <ErrorBoundary name={n}>{children}</ErrorBoundary>
}

export default function App() {
  return (
    <>
      <W n="Topbar"><Topbar /></W>
      <div className="mg">
        <div className="lp">
          <W n="KpiCards"><KpiCards /></W>
          <W n="SiteList"><SiteList /></W>
        </div>
        <div className="cp">
          <W n="KoreaMap"><KoreaMap /></W>
        </div>
        <div className="rp">
          <W n="AlertFeed"><AlertFeed /></W>
          <W n="Top5Sites"><Top5Sites /></W>
          <W n="TrendChart"><TrendChart /></W>
        </div>
      </div>
      <div className="bp">
        <W n="Timeline"><Timeline /></W>
        <W n="Recommendations"><Recommendations /></W>
      </div>
    </>
  )
}
