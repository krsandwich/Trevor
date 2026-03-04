import { useState, useEffect, useRef, useCallback } from 'react'

// ─── Boot sequence lines ───────────────────────────────────────────────────────
const BOOT_LINES = [
  { text: 'VICTORY OS v3.14.159  [MIT 100K Accelerate Edition]', delay: 0, color: 'cyan' },
  { text: 'Initializing kernel modules...', delay: 300, color: 'dim' },
  { text: 'Loading prize_recognition.ko ..................... [OK]', delay: 600, color: 'dim' },
  { text: 'Loading pitch_perfection.ko ...................... [OK]', delay: 900, color: 'dim' },
  { text: 'Loading seatmate_pride.ko ........................ [OK]', delay: 1200, color: 'dim' },
  { text: 'Mounting /dev/champion ...........................  [OK]', delay: 1500, color: 'dim' },
  { text: 'Checking trophy cabinet... FULL', delay: 1800, color: 'gold' },
  { text: '', delay: 2100, color: 'dim' },
  { text: '████████████████████████████████████████  100%', delay: 2400, color: 'green' },
  { text: '', delay: 2700, color: 'dim' },
  { text: '>> SYSTEM READY. Type `help` to get started.', delay: 3000, color: 'green' },
  { text: '', delay: 3200, color: 'dim' },
]

// ─── ASCII trophy ─────────────────────────────────────────────────────────────
const ASCII_TROPHY = `
       ___________
      '._==_==_=_.'
      .-\\:      /-.
     | (|:.     |) |
      '-|:.     |-'
        \\::.    /
         '::. .'
           ) (
         _.' '._
        '-------'
`

// ─── Commands ─────────────────────────────────────────────────────────────────
function buildCommandOutput(cmd) {
  const c = cmd.trim().toLowerCase()

  if (c === 'help') {
    return [
      { text: 'Available commands:', color: 'cyan' },
      { text: '' },
      { text: '  help           — show this menu', color: 'dim' },
      { text: '  about          — who won & why it matters', color: 'dim' },
      { text: '  stats          — live telemetry from the win', color: 'dim' },
      { text: '  trophy         — display victory hardware', color: 'dim' },
      { text: '  unlock_trophy  — decrypt the congrats message', color: 'dim' },
      { text: '  seatmates      — a note from Kylee & Serena', color: 'dim' },
      { text: '' },
    ]
  }

  if (c === 'about') {
    return [
      { text: '╔════════════════════════════════════════╗', color: 'gold' },
      { text: '║      MIT 100K ACCELERATE — 2025        ║', color: 'gold' },
      { text: '║           FIRST PRIZE WINNER           ║', color: 'gold' },
      { text: '╚════════════════════════════════════════╝', color: 'gold' },
      { text: '' },
      { text: '  Recipient:  Trevor', color: 'green' },
      { text: '  Category:   MIT $100K Entrepreneurship Competition', color: 'green' },
      { text: '  Track:      Accelerate', color: 'green' },
      { text: '  Place:      🏆 FIRST PRIZE', color: 'gold' },
      { text: '' },
      { text: '  Presented by: Kylee & Serena  💚', color: 'purple' },
      { text: '' },
    ]
  }

  if (c === 'stats') {
    return [{ type: 'stats' }]
  }

  if (c === 'trophy') {
    return [
      { text: ASCII_TROPHY, color: 'gold', pre: true },
      { text: '      MIT 100K ACCELERATE', color: 'gold' },
      { text: '          FIRST PRIZE', color: 'gold' },
      { text: '' },
      { text: '  We never doubted you for a second! Congrats on the win. 🏆', color: 'green' },
      { text: '' },
      { type: 'confetti' },
    ]
  }

  if (c === 'unlock_trophy') {
    return [{ type: 'unlock' }]
  }

  if (c === 'seatmates') {
    return [
      { text: '── SEATMATE PROFILES ───────────────────────', color: 'cyan' },
      { text: '' },
      { text: '  ┌─ KYLEE ──────────────────────────────┐', color: 'purple' },
      { text: '  │  Role:    Queen                      │', color: 'purple' },
      { text: '  │  Status:  Always right               │', color: 'purple' },
      { text: '  │  Note:    Deserves more credit        │', color: 'purple' },
      { text: '  └───────────────────────────────────────┘', color: 'purple' },
      { text: '' },
      { text: '  ┌─ SERENA ─────────────────────────────┐', color: 'cyan' },
      { text: '  │  Role:    Doctor by day               │', color: 'cyan' },
      { text: '  │           Goddess by night            │', color: 'cyan' },
      { text: '  │  Status:  Perfect in every way        │', color: 'cyan' },
      { text: '  └───────────────────────────────────────┘', color: 'cyan' },
      { text: '' },
      { text: '  Your biggest fans. Always.  💚', color: 'green' },
      { text: '' },
      { text: '── END PROFILES ────────────────────────────', color: 'cyan' },
      { text: '' },
    ]
  }

  if (c === '') {
    return []
  }

  return [
    { text: `command not found: ${cmd}`, color: 'error' },
    { text: "Type 'help' for available commands.", color: 'dim' },
    { text: '' },
  ]
}

// ─── Color classes ─────────────────────────────────────────────────────────────
function colorClass(color) {
  switch (color) {
    case 'green':  return 'text-neon-green text-glow-green'
    case 'cyan':   return 'text-neon-cyan text-glow-cyan'
    case 'gold':   return 'text-neon-gold text-glow-gold'
    case 'purple': return 'text-neon-purple text-glow-purple'
    case 'error':  return 'text-red-400'
    case 'dim':    return 'text-green-700'
    default:       return 'text-green-600'
  }
}

// ─── Confetti particle ────────────────────────────────────────────────────────
function Confetti({ active }) {
  const PARTICLES = 40
  const chars = ['✦', '★', '◆', '▲', '●', '✸', '❋']
  const colors = ['text-neon-gold', 'text-neon-green', 'text-neon-cyan', 'text-neon-purple']

  if (!active) return null
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50" aria-hidden="true">
      {Array.from({ length: PARTICLES }).map((_, i) => {
        const left = Math.random() * 100
        const duration = 1.5 + Math.random() * 2
        const delay = Math.random() * 0.8
        const char = chars[i % chars.length]
        const color = colors[i % colors.length]
        return (
          <span
            key={i}
            className={`absolute text-lg ${color} animate-fade-in`}
            style={{
              left: `${left}%`,
              top: '-10px',
              animation: `fall ${duration}s ease-in ${delay}s forwards`,
            }}
          >
            {char}
          </span>
        )
      })}
      <style>{`
        @keyframes fall {
          0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

// ─── Animated stats bar ───────────────────────────────────────────────────────
function StatBar({ pct, color }) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 60)
    return () => clearTimeout(t)
  }, [pct])
  return (
    <div className="mt-1 h-1.5 bg-green-900/30 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-700 ease-out ${
          color === 'gold'
            ? 'bg-neon-gold shadow-[0_0_8px_#ffd700]'
            : color === 'purple'
            ? 'bg-neon-purple shadow-[0_0_8px_#bf00ff]'
            : 'bg-neon-green shadow-[0_0_8px_#00ff88]'
        }`}
        style={{ width: `${width}%` }}
      />
    </div>
  )
}

function StatsOutput() {
  const [shown, setShown] = useState(0)
  const stats = [
    { label: 'Pitch clarity',       value: '99.97%',         pct: 99.97, color: 'green' },
    { label: 'Judge jaw-drop index', value: 'MAX',            pct: 100,   color: 'green' },
    { label: 'Seatmate pride',       value: 'INFINITE',       pct: 100,   color: 'gold' },
    { label: 'Competitive edge',     value: '+∞ σ above mean', pct: 100,   color: 'purple' },
  ]
  useEffect(() => {
    const timers = stats.map((_, i) =>
      setTimeout(() => setShown(i + 1), 200 + i * 450)
    )
    return () => timers.forEach(clearTimeout)
  }, [])
  return (
    <div className="mt-0.5 space-y-0.5">
      <div className="text-neon-cyan text-glow-cyan">── VICTORY TELEMETRY ──────────────────────</div>
      <div className="mt-2 space-y-3 px-2">
        {stats.map((stat, i) =>
          shown > i ? (
            <div key={i} className="animate-fade-in">
              <div className="flex justify-between text-sm">
                <span className="text-green-700">{stat.label}</span>
                <span className={colorClass(stat.color)}>{stat.value}</span>
              </div>
              <StatBar pct={stat.pct} color={stat.color} />
            </div>
          ) : null
        )}
      </div>
      {shown >= stats.length && (
        <div className="mt-3 animate-fade-in text-neon-green text-glow-green">
          {'  STATUS: NOMINAL ✓  All systems champion.'}
        </div>
      )}
      <div />
    </div>
  )
}

// ─── Unlock animation component ───────────────────────────────────────────────
function UnlockAnimation({ onDone }) {
  const [lines, setLines] = useState([])
  const steps = [
    { text: 'Requesting trophy credentials...', color: 'cyan', ms: 0 },
    { text: 'DECRYPTING ░░░░░░░░░░░░░░░░░░░░  0%', color: 'green', ms: 400 },
    { text: 'DECRYPTING ████░░░░░░░░░░░░░░░░ 20%', color: 'green', ms: 800 },
    { text: 'DECRYPTING ████████░░░░░░░░░░░░ 40%', color: 'green', ms: 1200 },
    { text: 'DECRYPTING ████████████░░░░░░░░ 60%', color: 'green', ms: 1600 },
    { text: 'DECRYPTING ████████████████░░░░ 80%', color: 'green', ms: 2000 },
    { text: 'DECRYPTING ████████████████████ 100%', color: 'gold', ms: 2400 },
    { text: '', ms: 2600 },
    { text: '╔══════════════════════════════════════════╗', color: 'gold', ms: 2800 },
    { text: '║                                          ║', color: 'gold', ms: 2850 },
    { text: '║   🏆  CONGRATULATIONS, TREVOR  🏆        ║', color: 'gold', ms: 2900 },
    { text: '║                                          ║', color: 'gold', ms: 2950 },
    { text: '║   MIT $100K ACCELERATE — FIRST PRIZE     ║', color: 'gold', ms: 3000 },
    { text: '║                                          ║', color: 'gold', ms: 3050 },
    { text: '║   We are the proudest seatmates in the   ║', color: 'green', ms: 3100 },
    { text: '║   world! Thank you for doing your        ║', color: 'green', ms: 3150 },
    { text: '║   fiduciary duty so well.  💚            ║', color: 'green', ms: 3200 },
    { text: '║                                          ║', color: 'gold', ms: 3250 },
    { text: '║                                          ║', color: 'gold', ms: 3300 },
    { text: '║              — Kylee & Serena            ║', color: 'purple', ms: 3350 },
    { text: '╚══════════════════════════════════════════╝', color: 'gold', ms: 3400 },
    { text: '', ms: 3500 },
  ]

  useEffect(() => {
    const timers = steps.map(({ text, color, ms }) =>
      setTimeout(() => setLines(prev => [...prev, { text, color }]), ms)
    )
    const doneTimer = setTimeout(onDone, 3700)
    return () => { timers.forEach(clearTimeout); clearTimeout(doneTimer) }
  }, [])

  return (
    <>
      {lines.map((l, i) => (
        <div key={i} className={`whitespace-pre animate-fade-in ${colorClass(l.color)}`}>
          {l.text}
        </div>
      ))}
    </>
  )
}

// ─── Grid background ──────────────────────────────────────────────────────────
function GridBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00ff8808" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {/* scan line */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-neon-green/20 to-transparent animate-scan" />
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase] = useState('booting') // 'booting' | 'ready'
  const [bootLines, setBootLines] = useState([])
  const [history, setHistory] = useState([])    // { type: 'input'|'output', content }
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [confetti, setConfetti] = useState(false)
  const [unlocking, setUnlocking] = useState(false)
  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  const runBoot = useCallback(() => {
    setPhase('booting')
    setBootLines([])
    setHistory([])
    BOOT_LINES.forEach(({ text, delay, color }) => {
      setTimeout(() => {
        setBootLines(prev => [...prev, { text, color }])
      }, delay)
    })
    setTimeout(() => setPhase('ready'), BOOT_LINES.at(-1).delay + 200)
  }, [])

  // Initial boot
  useEffect(() => { runBoot() }, [runBoot])

  // Auto-scroll: observe any DOM mutation inside the output area
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const observer = new MutationObserver(() => {
      el.scrollTop = el.scrollHeight
    })
    observer.observe(el, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  // Focus input on click anywhere
  const focusInput = () => inputRef.current?.focus()

  const fireConfetti = () => {
    setConfetti(true)
    setTimeout(() => setConfetti(false), 4000)
  }

  const submitCommand = useCallback(() => {
    const trimmed = input.trim()
    if (trimmed) {
      setCmdHistory(prev => [trimmed, ...prev])
    }
    setHistoryIdx(-1)
    setInput('')

    const prompt = { type: 'prompt', text: trimmed }

    if (trimmed.toLowerCase() === 'trophy') {
      const lines = buildCommandOutput(trimmed)
      setHistory(prev => [...prev, prompt, { type: 'output', lines }])
      fireConfetti()
      return
    }

    if (trimmed.toLowerCase() === 'unlock_trophy') {
      setHistory(prev => [...prev, prompt, { type: 'unlock' }])
      setUnlocking(true)
      return
    }

    if (trimmed.toLowerCase() === 'stats') {
      setHistory(prev => [...prev, prompt, { type: 'stats' }])
      return
    }

    const lines = buildCommandOutput(trimmed)
    setHistory(prev => [...prev, prompt, { type: 'output', lines }])
  }, [input, runBoot])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      submitCommand()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHistoryIdx(idx => {
        const next = Math.min(idx + 1, cmdHistory.length - 1)
        setInput(cmdHistory[next] ?? '')
        return next
      })
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHistoryIdx(idx => {
        const next = Math.max(idx - 1, -1)
        setInput(next === -1 ? '' : (cmdHistory[next] ?? ''))
        return next
      })
    }
  }, [submitCommand, cmdHistory])

  const PROMPT = 'trevor@mit100k:~$'

  return (
    <div
      className="relative h-screen w-screen bg-[#050a07] overflow-hidden font-mono text-sm sm:text-base"
      onClick={focusInput}
    >
      <GridBackground />
      <Confetti active={confetti} />

      {/* Terminal window */}
      <main
        className="relative z-10 h-full flex flex-col"
        role="main"
        aria-label="Victory Terminal"
      >
        {/* Header bar */}
        <header className="flex items-center gap-2 px-4 py-2 border-b border-neon-green/20 bg-black/40 backdrop-blur-sm shrink-0">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-neon-green/80" />
          </div>
          <span className="mx-auto text-xs text-neon-cyan/70 tracking-widest uppercase">
            victory-terminal — trevor@mit100k
          </span>
        </header>

        {/* Output area */}
        <section
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 pt-4 pb-2 space-y-0.5"
          aria-live="polite"
          aria-label="Terminal output"
        >
          {/* Boot lines */}
          {bootLines.map((line, i) => (
            <div key={`boot-${i}`} className={`whitespace-pre animate-fade-in leading-6 ${colorClass(line.color)}`}>
              {line.text}
            </div>
          ))}

          {/* Command history */}
          {phase === 'ready' && history.map((entry, i) => {
            if (entry.type === 'prompt') {
              return (
                <div key={i} className="flex gap-2 leading-6 mt-1">
                  <span className="text-neon-cyan text-glow-cyan shrink-0">{PROMPT}</span>
                  <span className="text-neon-green text-glow-green">{entry.text}</span>
                </div>
              )
            }
            if (entry.type === 'output') {
              return (
                <div key={i} className="mt-0.5">
                  {entry.lines.map((l, j) => {
                    if (l.type === 'confetti') return null
                    return (
                      <div key={j} className={`whitespace-pre leading-6 animate-fade-in ${colorClass(l.color)}`}>
                        {l.text}
                      </div>
                    )
                  })}
                </div>
              )
            }
            if (entry.type === 'stats') {
              return (
                <div key={i} className="mt-0.5">
                  <StatsOutput />
                </div>
              )
            }
            if (entry.type === 'unlock') {
              return (
                <div key={i} className="mt-0.5">
                  <UnlockAnimation onDone={() => { setUnlocking(false); fireConfetti() }} />
                </div>
              )
            }
            return null
          })}

        </section>

        {/* Input row */}
        {phase === 'ready' && (
          <div className="shrink-0 flex items-center gap-2 px-4 py-3 border-t border-neon-green/20 bg-black/20">
            <label htmlFor="terminal-input" className="text-neon-cyan text-glow-cyan shrink-0 select-none">
              {PROMPT}
            </label>
            <div className="relative flex-1 flex items-center">
              <input
                id="terminal-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
                aria-label="Terminal input"
                className="w-full bg-transparent text-neon-green text-glow-green caret-transparent outline-none border-none"
              />
              {/* Blinking cursor */}
              <span
                aria-hidden="true"
                className="absolute top-0 bottom-0 my-auto h-5 w-2 bg-neon-green text-glow-green animate-blink"
                style={{ left: `${input.length}ch` }}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
