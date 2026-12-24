'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'

const BOT_API = process.env.NEXT_PUBLIC_REPAIR_BOT_URL || 'https://repair-bot-production.up.railway.app'
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://utvgxpczxqxnjaqnpmtb.supabase.co'
// Public anon key (safe in the browser; access is limited by Supabase row-level security)
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV0dmd4cGN6eHF4bmphcW5wbXRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MzY4MzMsImV4cCI6MjA5NTExMjgzM30.UHmbYvMqHok52eSv9nTNCpKQXly0X6ckeFsZoYOoa2Q'

const CONFIG = {
  siteKey: 'fixhome',
  title: 'Houston Home Fix',
  initials: 'HF',
  phone: '(346) 489-6281',
  diagnostic: '$65',
  storageKey: 'hhf_session',
  hidden: /^\/(api|admin)(\/|$)/,
  noAutoOpen: /^\/(contacts|coupon)(\/|$)/,
  fixedBarSelector: '.mbar',
  colors: { header: '#13233F', avatar: '#B8893B', subtitle: '#E3C27E', user: '#13233F', button: '#A63D2F', chipBg: '#FBF7EC', chipText: '#13233F', chipBorder: '#E2D6B8' },
}

const APPLIANCES = {
  fridge: { noun: 'refrigerator', chips: ['Not cooling', 'Leaking water', 'Ice maker not working', 'Making noise'] },
  'ice-maker': { noun: 'ice maker', chips: ['Not making ice', 'Leaking water', 'Ice is small or cloudy', 'Making noise'] },
  washer: { noun: 'washer', chips: ['Will not spin', 'Will not drain', 'Leaking water', 'Loud noise'] },
  dryer: { noun: 'dryer', chips: ['Not heating', 'Will not start', 'Takes too long to dry', 'Loud noise'] },
  dishwasher: { noun: 'dishwasher', chips: ['Not draining', 'Not cleaning well', 'Leaking', 'Error code'] },
  oven: { noun: 'oven', chips: ['Not heating', 'Wrong temperature', 'Control panel issue', 'Door will not latch'] },
  cooktop: { noun: 'cooktop', chips: ['Burner will not light', 'Element not heating', 'Controls not working', 'Clicking noise'] },
  'range-stove': { noun: 'range', chips: ['Oven not heating', 'Burner will not light', 'Controls not working', 'Clicking noise'] },
}

function applianceChips(noun, list) {
  return list.map(l => ({ label: l, message: `My ${noun} problem: ${l.toLowerCase()}.` }))
}

const START_CHIPS = [
  { label: 'Refrigerator', message: 'I have a problem with my refrigerator.' },
  { label: 'Washer or dryer', message: 'I have a problem with my washer or dryer.' },
  { label: 'Dishwasher', message: 'I have a problem with my dishwasher.' },
  { label: 'Oven or cooktop', message: 'I have a problem with my oven or cooktop.' },
]

function getContext(pathname, pageTitle) {
  const path = pathname.replace(/\/+$/, '')
  const slug = path.split('/').filter(Boolean).pop() || ''
  const title = (pageTitle || '').slice(0, 90)

  const svc = slug.match(/^(fridge|ice-maker|washer|dryer|dishwasher|oven|cooktop|range-stove)-repair$/)
  if (svc) {
    const a = APPLIANCES[svc[1]]
    return {
      label: `${a.noun} repair`,
      greeting: [`Hi! Is your ${a.noun} giving you trouble? 👋`, `Tell me what it is doing and I will help you figure it out. Free, no obligation.`],
      chips: applianceChips(a.noun, a.chips),
      botContext: `${a.noun} repair service page`,
    }
  }

  const area = slug.match(/^appliance-repair-(.+)$/)
  if (area) {
    const name = humanize(area[1])
    return {
      label: `appliance repair in ${name}`,
      greeting: [`Hi! Need an appliance looked at in ${name}? 👋`, `Tell me what is going on and I will help you figure it out. Free. If it needs a technician, we can set up a visit.`],
      chips: [...START_CHIPS.slice(0, 3), { label: 'Book a visit', message: `I would like to book a technician visit in ${name}.` }],
      botContext: `${name} service area page (appliance repair in ${name})`,
    }
  }

  const brand = slug.match(/^(.+)-appliance-repair$/)
  if (brand && slug !== 'brands-we-service-repair') {
    const name = humanize(brand[1])
    return {
      label: `${name} repair`,
      greeting: [`Hi! Got a ${name} appliance acting up? 👋`, `Tell me which appliance it is and what it is doing, and I will help you sort it out. Free.`],
      chips: START_CHIPS.map(c => ({ ...c, message: c.message.replace('my ', `my ${name} `) })),
      botContext: `${name} brand page (${name} appliance repair)`,
    }
  }

  if (path && path !== '' && title && !/contacts|coupon|privacy|terms/.test(path)) {
    return {
      label: 'appliance repair in Houston',
      greeting: [`Hi! Reading "${title}"? 👋`, `Is your appliance doing this right now? Tell me the brand and what it is doing, and I will help you sort it out. Free.`],
      chips: [
        { label: 'Yes, same problem', message: `Yes, I have the problem described in "${title}".` },
        { label: 'A different problem', message: 'I have a different problem with my appliance.' },
        { label: 'Just reading', dismiss: true },
      ],
      botContext: `Article or guide page: "${title}". The visitor was asked whether they have this problem right now.`,
    }
  }

  return {
    label: 'appliance repair in Houston',
    greeting: ['Hi! Is an appliance giving you trouble? 👋', `Tell me what it is doing and I will help you troubleshoot. Free, no obligation.`],
    chips: START_CHIPS,
    botContext: 'appliance repair in Houston (home page)',
  }
}


const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

function detectLanguage(text) {
  if (/[а-яёА-ЯЁ]/.test(text)) return /[іїєґІЇЄҐ]/.test(text) ? 'uk' : 'ru'
  if (/\b(que|como|donde|cuando|por|para|hola|gracias)\b/i.test(text)) return 'es'
  return 'en'
}

function humanize(slug) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

function readH1() {
  if (typeof document === 'undefined') return ''
  return ((document.querySelector('h1') || {}).textContent || '').replace(/\s+/g, ' ').trim()
}

function readMetaDescription() {
  if (typeof document === 'undefined') return ''
  const m = document.querySelector('meta[name="description"]')
  return ((m && m.getAttribute('content')) || '').trim().slice(0, 300)
}

const delay = ms => new Promise(r => setTimeout(r, ms))

function TypingDots() {
  return (
    <span style={{ display: 'inline-flex', gap: 3, alignItems: 'center', height: 16 }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: 6, height: 6, borderRadius: '50%', background: '#9ca3af', display: 'inline-block',
          animation: `rhcDot 1.2s ${i * 0.2}s infinite ease-in-out`,
        }} />
      ))}
      <style>{`@keyframes rhcDot{0%,80%,100%{opacity:.3;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}`}</style>
    </span>
  )
}

const inputStyle = { border: '1px solid #d1d5db', borderRadius: 8, padding: '7px 10px', fontSize: 13, outline: 'none', width: '100%', boxSizing: 'border-box' }

export default function ChatWidget() {
  const [phase, setPhase] = useState('closed')
  const [messages, setMessages] = useState([])
  const [inputVal, setInputVal] = useState('')
  const [sessionId, setSessionId] = useState(null)
  const [showLead, setShowLead] = useState(false)
  const [leadSent, setLeadSent] = useState(false)
  const [lead, setLead] = useState({ name: '', phone: '', zip: '' })
  const pathname = usePathname() || '/'
  const [pageTitle, setPageTitle] = useState('')
  const [previewReady, setPreviewReady] = useState(false)
  const [sending, setSending] = useState(false)
  const [badgeVisible, setBadgeVisible] = useState(true)
  const [bottom, setBottom] = useState(24)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const previewDoneRef = useRef(false)
  const realtimeRef = useRef(null)
  const runIdRef = useRef(0)
  const seenIdsRef = useRef(new Set())

  // Keep clear of a fixed mobile call bar, if the site has one
  useEffect(() => {
    function measure() {
      const bar = document.querySelector(CONFIG.fixedBarSelector || '.__none__')
      const shown = bar && getComputedStyle(bar).display !== 'none' && getComputedStyle(bar).position === 'fixed'
      setBottom(shown ? bar.offsetHeight + 14 : 24)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [pathname])

  // The widget lives in the root layout, so follow client-side navigation
  useEffect(() => {
    const t = setTimeout(() => setPageTitle(readH1()), 400)
    // Never wipe a real conversation: a session exists once the visitor has sent a message
    if (phase !== 'real' && !sessionId) {
      previewDoneRef.current = false
      runIdRef.current++
      setPreviewReady(false)
      setMessages([])
    }
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (messagesEndRef.current) messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Auto-open after 7s (once per browser session)
  useEffect(() => {
    try {
      if (sessionStorage.getItem('chat_opened')) return
    } catch { return }
    if (CONFIG.noAutoOpen.test(window.location.pathname)) return
    const t = setTimeout(() => {
      setPhase(p => (p === 'closed' ? 'preview' : p))
      try { sessionStorage.setItem('chat_opened', '1') } catch {}
    }, 7000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (phase !== 'preview' || previewDoneRef.current) return
    previewDoneRef.current = true
    const runId = ++runIdRef.current
    ;(async () => {
      await delay(350)
      if (runIdRef.current !== runId) return
      runPreview(getContext(pathname, readH1()).greeting, runId)
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, pathname])

  const addMsg = useCallback(msg => {
    setMessages(prev => [...prev, { ...msg, id: Math.random().toString(36).slice(2) }])
  }, [])

  const replaceTyping = useCallback((text, role = 'bot') => {
    setMessages(prev => {
      const idx = [...prev].reverse().findIndex(m => m.isTyping)
      if (idx === -1) return [...prev, { id: Math.random().toString(36).slice(2), role, text }]
      const realIdx = prev.length - 1 - idx
      const next = [...prev]
      next[realIdx] = { id: next[realIdx].id, role, text }
      return next
    })
  }, [])

  async function runPreview(greeting, runId) {
    for (const text of greeting) {
      if (runIdRef.current !== runId) return
      addMsg({ role: 'bot', text: '...', isTyping: true })
      await delay(700 + text.length * 14)
      if (runIdRef.current !== runId) return
      replaceTyping(text, 'bot')
      await delay(350)
    }
    if (runIdRef.current === runId) setPreviewReady(true)
  }

  const subscribeRealtime = useCallback(sid => {
    if (realtimeRef.current) return
    const channel = supabase
      .channel(`chat:${sid}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `session_id=eq.${sid}` }, payload => {
        const row = payload.new
        if (row.id) {
          if (seenIdsRef.current.has(row.id)) return
          seenIdsRef.current.add(row.id)
        }
        if (row.role === 'bot' || row.role === 'tech') {
          setMessages(prev => [...prev.filter(m => !m.isTyping), { id: Math.random().toString(36).slice(2), role: row.role, text: row.text }])
          setShowLead(true)
        }
      })
      .subscribe()
    realtimeRef.current = channel
  }, [])

  // Fallback for realtime: mobile browsers drop the websocket (sleep, tab switch, network change),
  // and then replies only appear after a page reload. Poll for messages we have not seen yet.
  const pollMessages = useCallback(async sid => {
    const { data } = await supabase.from('chat_messages').select('id, role, text').eq('session_id', sid).order('created_at', { ascending: true }).limit(50)
    if (!data) return
    const fresh = data.filter(m => m.id && !seenIdsRef.current.has(m.id))
    if (fresh.length === 0) return
    fresh.forEach(m => seenIdsRef.current.add(m.id))
    const incoming = fresh.filter(m => m.role === 'bot' || m.role === 'tech')
    if (incoming.length === 0) return
    setMessages(prev => [...prev.filter(m => !m.isTyping), ...incoming.map(m => ({ id: Math.random().toString(36).slice(2), role: m.role, text: m.text }))])
    setShowLead(true)
  }, [])

  useEffect(() => {
    if (!sessionId) return
    const tick = () => { if (document.visibilityState === 'visible') pollMessages(sessionId) }
    const iv = setInterval(tick, 3000)
    document.addEventListener('visibilitychange', tick)
    window.addEventListener('online', tick)
    return () => {
      clearInterval(iv)
      document.removeEventListener('visibilitychange', tick)
      window.removeEventListener('online', tick)
    }
  }, [sessionId, pollMessages])

  async function fetchHistory(sid) {
    const { data } = await supabase.from('chat_messages').select('id, role, text').eq('session_id', sid).order('created_at', { ascending: true }).limit(50)
    if (data && data.length > 0) {
      data.forEach(m => { if (m.id) seenIdsRef.current.add(m.id) })
      setMessages(data.map(m => ({ id: Math.random().toString(36).slice(2), role: m.role, text: m.text })))
      setPhase('real')
      previewDoneRef.current = true
    }
  }

  // Restore the conversation (7-day TTL) after a reload
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey)
      if (!raw) return
      const saved = JSON.parse(raw)
      if (saved && saved.id && saved.expires > Date.now()) {
        setSessionId(saved.id)
        subscribeRealtime(saved.id)
        fetchHistory(saved.id)
        try { sessionStorage.setItem('chat_opened', '1') } catch {}
      } else {
        localStorage.removeItem(CONFIG.storageKey)
      }
    } catch { /* ignore corrupt storage */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function sendMessage(text) {
    if (!text.trim()) return
    setSending(true)

    let sid = sessionId
    if (!sid) {
      sid = crypto.randomUUID()
      setSessionId(sid)
      try { localStorage.setItem(CONFIG.storageKey, JSON.stringify({ id: sid, expires: Date.now() + 7 * 24 * 60 * 60 * 1000 })) } catch {}
      subscribeRealtime(sid)
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    addMsg({ role: 'user', text })
    setInputVal('')
    addMsg({ role: 'bot', text: '...', isTyping: true })

    try {
      const result = await fetch(`${BOT_API}/chat/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          site: CONFIG.siteKey,
          sessionId: sid,
          message: text,
          language: detectLanguage(text),
          pageUrl: window.location.href,
          pageContext: getContext(pathname, pageTitle || readH1()).botContext,
          pageTitle: pageTitle || readH1(),
          pageDescription: readMetaDescription(),
        }),
      }).then(r => r.json())
      if (result.aiReplied === false) setMessages(prev => prev.filter(m => !m.isTyping))
    } catch {
      // The request can fail on mobile networks while the reply still arrives through realtime.
      setTimeout(() => {
        setMessages(prev => {
          const idx = prev.findIndex(m => m.isTyping)
          if (idx === -1) return prev
          const next = [...prev]
          next[idx] = { id: next[idx].id, role: 'bot', text: `Connection error. Please call us at ${CONFIG.phone}.` }
          return next
        })
      }, 45000)
    } finally {
      setSending(false)
    }
  }

  async function submitLead() {
    if (!lead.name || !lead.phone) return
    try {
      await fetch(`${BOT_API}/chat/lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site: CONFIG.siteKey, sessionId, name: lead.name, phone: lead.phone, zip: lead.zip, technicianId: null }),
      })
    } catch { /* still show success to the visitor */ }
    setLeadSent(true)
  }

  function openChat() {
    setBadgeVisible(false)
    if (phase === 'closed') {
      // Reopening a real conversation must bring back the input row
      setPhase(sessionId ? 'real' : 'preview')
      if (sessionId) setTimeout(() => inputRef.current && inputRef.current.focus(), 100)
    }
  }

  function switchToReal() {
    setPhase('real')
    setTimeout(() => inputRef.current && inputRef.current.focus(), 100)
  }

  function handleChip(chip) {
    if (chip.dismiss) { setPhase('closed'); return }
    setPhase('real')
    if (chip.message) sendMessage(chip.message)
  }

  if (CONFIG.hidden.test(pathname)) return null

  const ctx = getContext(pathname, pageTitle)
  const isOpen = phase !== 'closed'
  const C = CONFIG.colors

  return (
    <div style={{ position: 'fixed', bottom, right: 16, zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, maxWidth: 'calc(100vw - 32px)' }}>
      {isOpen && (
        <div style={{ width: 320, maxWidth: '100%', background: '#fff', borderRadius: 16, border: '0.5px solid #d3d1c7', boxShadow: '0 8px 32px rgba(0,0,0,0.18)', display: 'flex', flexDirection: 'column', overflow: 'hidden', maxHeight: 'min(520px, calc(100vh - 120px))' }}>
          <div style={{ background: C.header, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: C.avatar, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, color: '#fff', flexShrink: 0 }}>
              {CONFIG.initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 13, lineHeight: '1.2' }}>{CONFIG.title}</div>
              <div style={{ color: C.subtitle, fontSize: 11, marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Virtual assistant · {ctx.label}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80' }} />
              <button onClick={() => setPhase('closed')} style={{ background: 'none', border: 'none', color: C.subtitle, cursor: 'pointer', fontSize: 18, lineHeight: 1, padding: 0 }} aria-label="Close chat">×</button>
            </div>
          </div>

          <div style={{ background: '#f8f8f6', flex: '1 1 auto', overflowY: 'auto', padding: '12px 10px', minHeight: 160 }}>
            {messages.map(m => (
              <div key={m.id} style={{ marginBottom: 8, display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                {m.isTyping ? (
                  <div style={{ background: '#fff', border: '0.5px solid #d3d1c7', padding: '8px 12px', borderRadius: '4px 12px 12px 12px', fontSize: 13 }}><TypingDots /></div>
                ) : m.role === 'user' ? (
                  <div style={{ background: C.user, color: '#fff', padding: '8px 12px', borderRadius: '12px 4px 12px 12px', fontSize: 13, maxWidth: '80%', whiteSpace: 'pre-wrap' }}>{m.text}</div>
                ) : (
                  <div style={{ maxWidth: '85%' }}>
                    <div style={{ background: '#fff', border: '0.5px solid #d3d1c7', padding: '8px 12px', borderRadius: '4px 12px 12px 12px', fontSize: 13, color: '#111', whiteSpace: 'pre-wrap', lineHeight: 1.4 }}>{m.text}</div>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {showLead && !leadSent && phase === 'real' && (
            <div style={{ background: '#f0fdf4', borderTop: '1px solid #bbf7d0', padding: '10px 14px', flexShrink: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#166534', marginBottom: 6 }}>Schedule a {CONFIG.diagnostic} diagnostic visit?</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <input placeholder="Your name" value={lead.name} onChange={e => setLead(p => ({ ...p, name: e.target.value }))} style={inputStyle} />
                <input placeholder="Phone number" inputMode="tel" value={lead.phone} onChange={e => setLead(p => ({ ...p, phone: e.target.value }))} style={inputStyle} />
                <input placeholder="ZIP code" inputMode="numeric" value={lead.zip} onChange={e => setLead(p => ({ ...p, zip: e.target.value }))} style={{ ...inputStyle, width: '50%' }} />
                <button onClick={submitLead} style={{ background: C.button, color: '#fff', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Request a visit →</button>
              </div>
            </div>
          )}

          {leadSent && (
            <div style={{ background: '#f0fdf4', borderTop: '1px solid #bbf7d0', padding: '10px 14px', fontSize: 13, color: '#166534', fontWeight: 600, flexShrink: 0 }}>
              ✅ Request sent! We&apos;ll contact you shortly.
            </div>
          )}

          {phase === 'preview' && previewReady && (
            <div style={{ padding: '10px 12px', borderTop: '1px solid #e5e7eb', background: '#fff', flexShrink: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                {ctx.chips.map(chip => (
                  <button key={chip.label} onClick={() => handleChip(chip)} style={{ background: C.chipBg, color: C.chipText, border: `1px solid ${C.chipBorder}`, borderRadius: 16, padding: '6px 11px', fontSize: 12, fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}>
                    {chip.label}
                  </button>
                ))}
              </div>
              <button onClick={switchToReal} style={{ width: '100%', background: C.button, color: '#fff', border: 'none', borderRadius: 8, padding: '9px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Type your own question →
              </button>
            </div>
          )}

          {phase === 'real' && (
            <div style={{ padding: '8px 10px', borderTop: '1px solid #e5e7eb', background: '#fff', display: 'flex', gap: 8, flexShrink: 0 }}>
              <input
                ref={inputRef}
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(inputVal) } }}
                placeholder="Type your question..."
                style={{ flex: 1, minWidth: 0, border: '1px solid #d1d5db', borderRadius: 20, padding: '7px 12px', fontSize: 16, outline: 'none' }}
                disabled={sending}
              />
              <button onClick={() => sendMessage(inputVal)} disabled={sending || !inputVal.trim()} style={{ width: 34, height: 34, borderRadius: '50%', background: C.button, border: 'none', cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: inputVal.trim() ? 1 : 0.5 }} aria-label="Send">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
              </button>
            </div>
          )}
        </div>
      )}

      <button onClick={isOpen ? () => setPhase('closed') : openChat} style={{ width: 56, height: 56, borderRadius: '50%', background: C.button, border: 'none', cursor: 'pointer', position: 'relative', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label={isOpen ? 'Close chat' : 'Open chat'}>
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
        )}
        {badgeVisible && !isOpen && (
          <span style={{ position: 'absolute', top: -2, right: -2, width: 18, height: 18, borderRadius: '50%', background: '#ef4444', color: '#fff', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>1</span>
        )}
      </button>
    </div>
  )
}
