import { useState } from 'react'
import { Activity, AudioLines, Bookmark, BriefcaseBusiness, Camera, CheckCheck, Heart, Search, Send, Users } from 'lucide-react'

function Relay({ interactive }) {
  const [messages, setMessages] = useState(['Just pushed the update!', 'Looks good. The chat is back in sync.'])
  const [draft, setDraft] = useState('')
  const [online, setOnline] = useState(true)
  const [pending, setPending] = useState(0)
  function send(event) {
    event.preventDefault()
    if (!draft.trim()) return
    setMessages([...messages, draft.trim()])
    if (!online) setPending(pending + 1)
    setDraft('')
  }
  return (
    <div className="relay-demo sample">
      <div className="demo-bar"><AudioLines />Relay <small>Team workspace</small></div>
      <div className="chat-layout">
        <div className="chat-list">
          <span><Search />Search</span>
          <span><Users />Platform crew</span>
          <span><i/>Maya</span><span><i/>Liam</span>
        </div>
        <div className="conversation">
          <div><b>Platform crew</b> <small>{online ? 'Online' : 'Offline'}</small></div>
          <div className="messages" aria-live="polite">
            {messages.slice(-3).map((message, i, shown) => {
              const index = messages.length - shown.length + i
              return <span key={index} className={index === 0 ? '' : 'mine'}>{message}
                {index !== 0 && (index >= messages.length - pending ? <em>Queued</em> : <CheckCheck />)}
              </span>
            })}
          </div>
          {interactive && <form onSubmit={send}>
            <input placeholder="Message the group" aria-label="Sample message" value={draft}
              maxLength={78} onChange={e => setDraft(e.target.value)} />
            <button aria-label="Send sample" disabled={!draft.trim()}><Send /></button>
          </form>}
        </div>
      </div>
      {interactive && <div className="demo-bottom">
        <button onClick={() => { setOnline(!online); setPending(0) }}>{online ? 'Go offline' : 'Reconnect'}</button>
        <span>{online ? 'Try sending a message offline, then reconnect.' : `${pending} queued for delivery`}</span>
      </div>}
    </div>
  )
}

const series = {
  '1W': [63, 69, 63, 74, 72, 80, 85, 80, 90],
  '1M': [22, 26, 20, 23, 17, 29, 32, 31, 37, 43, 35, 37, 42, 41, 50, 46, 55, 67, 60, 64, 61, 55, 51, 63, 69, 63, 74, 72, 80, 85, 80, 90],
  '1Y': [12, 27, 42, 37, 40, 34, 25, 31, 20, 32, 50, 59, 54, 61, 73, 80, 63, 55, 60, 45, 36, 29, 22, 43, 55, 63, 90],
}
function Stock({ interactive }) {
  const [period, setPeriod] = useState('1M')
  const points = series[period]
  const path = points.map((n, i) => (i ? 'L' : 'M') + (i * 400 / (points.length - 1)) + ',' + (100 - n)).join(' ')
  const change = ((points.at(-1) - points[0]) / (400 + points[0]) * 100).toFixed(2)
  const gradient = interactive ? 'chart-modal' : 'chart'
  return <div className="stock-demo sample">
    <div className="demo-bar"><Activity/>Strategy dashboard <small>Paper trading</small></div>
    <div className="stock-head">
      <div aria-live="polite"><small>Portfolio value</small><strong>${(10000 + points.at(-1) * 25).toLocaleString('en-CA')}.00</strong><em>+{change}%</em></div>
      <div className="ranges">{Object.keys(series).map(key => interactive ?
        <button key={key} aria-pressed={period===key} onClick={() => setPeriod(key)}>{key}</button> :
        <span key={key} className={period === key ? 'chosen' : ''}>{key}</span>)}</div>
    </div>
    <svg className="chart" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="currentColor" stopOpacity=".38"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/>
      </linearGradient></defs>
      <path d={path+' L400 100 L0 100 Z'} fill={`url(#${gradient})`} />
      <path key={period} pathLength="1" d={path} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/>
    </svg>
  </div>
}

function Snapshare({ interactive }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  return <div className="snap-demo sample">
    <div className="demo-bar"><Camera />Snapshare <small>Explore</small></div>
    <div className="photo"><span>Toronto, ON</span></div>
    <div className="reactions">
      {interactive ? <button aria-label="Like sample post" aria-pressed={liked} onClick={() => setLiked(!liked)}><Heart/></button> : <Heart/>}
      <span aria-live="polite">{liked ? 129 : 128} likes</span>
      {interactive ? <button aria-label="Save sample post" aria-pressed={saved} onClick={() => setSaved(!saved)}><Bookmark/> {saved ? 'Saved' : 'Save'}</button> : <Bookmark/>}
    </div>
  </div>
}

const skills = ['React', 'TypeScript', 'Docker', 'Python', 'SQL', 'AWS', 'Java', 'C#', 'Redis', 'Express', 'Go', 'Node.js', 'Kotlin', 'Swift', 'Rust', 'C++', 'Angular']
const profile = ['React', 'TypeScript', 'Python', 'SQL']
function Apply({ interactive }) {
  const [posting, setPosting] = useState('Build web apps with React, TypeScript, SQL and AWS.')
  const terms = posting.toLowerCase().split(/[^a-z0-9+#.]+/).map(word => word.replace(/\.+$/, ''))
  const required = skills.filter(s => terms.includes(s.toLowerCase()))
  const score = required.length ? Math.round(required.filter(s => profile.includes(s)).length * 100 / required.length) : 0
  return <div className="apply-demo sample">
    <div className="demo-bar"><BriefcaseBusiness/> ApplyIQ <small>Job analyzer</small></div>
    <div className="match">
      <div className="score" style={{'--pct':score+'%'}}><b>{required.length ? score+'%' : '—'}</b></div>
      <div><strong>Skill match</strong>
        <div className="terms">{required.map(term=><span className={profile.includes(term) ? 'matched' : ''} key={term}>{term}</span>)}</div>
        <small aria-live="polite">{required.length ? 'Missing skills · ' + (required.filter(s => !profile.includes(s)).join(', ') || 'None') : 'Try React, SQL, or AWS'}</small>
      </div>
    </div>
    {interactive && <label>Try a job description
      <textarea value={posting} rows="2" maxLength="500" onChange={e => setPosting(e.target.value)}/>
      <small>Sample profile · {profile.join(', ')}</small>
    </label>}
  </div>
}

const demos = { relay: Relay, stock: Stock, snapshare: Snapshare, apply: Apply }
export default function Preview({ id, interactive = false }) {
  const Demo = demos[id]
  return <div className={`preview ${id} ${interactive ? 'play' : 'still'}`} aria-hidden={!interactive}>
    <Demo interactive={interactive} />
  </div>
}
