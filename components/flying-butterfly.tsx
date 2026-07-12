"use client"

import { useEffect, useRef } from "react"

export function FlyingButterfly({
  top = "8rem",
  size = 120,
  duration = 13,
  delay = 0,
}: {
  top?: string
  size?: number
  duration?: number
  delay?: number
}) {
  const repelRef = useRef<HTMLDivElement>(null)
  const flutterRef = useRef<HTMLDivElement>(null)
  const offset = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const RADIUS = 140 // px: how close the cursor must get before the butterfly reacts
    const MAX = 100 // px: how far it drifts away from the cursor
    const EASE = 0.14 // 0-1: higher = snappier reaction, lower = calmer glide

    const cursor = { x: -9999, y: -9999 }
    let raf = 0

    const onMove = (e: MouseEvent) => {
      cursor.x = e.clientX
      cursor.y = e.clientY
    }

    // Single rAF loop: measured position always reflects the applied offset (no CSS
    // transition lag), so there is no feedback jitter. Smoothing is done here via EASE.
    const tick = () => {
      const el = flutterRef.current
      const wrap = repelRef.current
      if (el && wrap) {
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const baseX = cx - offset.current.x
        const baseY = cy - offset.current.y
        const dx = baseX - cursor.x
        const dy = baseY - cursor.y
        const dist = Math.hypot(dx, dy)
        let tx = 0
        let ty = 0
        if (dist < RADIUS && dist > 0.001) {
          const push = ((RADIUS - dist) / RADIUS) * MAX
          tx = (dx / dist) * push
          ty = (dy / dist) * push
        }
        offset.current.x += (tx - offset.current.x) * EASE
        offset.current.y += (ty - offset.current.y) * EASE
        wrap.style.transform = `translate(${offset.current.x}px, ${offset.current.y}px)`
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("mousemove", onMove)
    }
  }, [])

  return (
    <div
      ref={repelRef}
      className="fixed left-0 z-50 pointer-events-none"
      style={{ top, willChange: "transform" }}
    >
      <div
        className="butterfly-fly"
        style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
      >
        <div ref={flutterRef} className="butterfly-flutter">
        <svg
          width={size}
          height={size * 0.75}
          viewBox="0 0 1200 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          <defs>
            <linearGradient id="wingBlueL" x1="0%" y1="100%" x2="80%" y2="0%">
              <stop offset="0%" style={{ stopColor: "#00e5ff" }} />
              <stop offset="25%" style={{ stopColor: "#00ccff" }} />
              <stop offset="50%" style={{ stopColor: "#00a0ff" }} />
              <stop offset="75%" style={{ stopColor: "#3366dd" }} />
              <stop offset="100%" style={{ stopColor: "#1a1a60" }} />
            </linearGradient>
            <linearGradient id="wingBlueR" x1="100%" y1="100%" x2="20%" y2="0%">
              <stop offset="0%" style={{ stopColor: "#00e5ff" }} />
              <stop offset="25%" style={{ stopColor: "#00ccff" }} />
              <stop offset="50%" style={{ stopColor: "#00a0ff" }} />
              <stop offset="75%" style={{ stopColor: "#3366dd" }} />
              <stop offset="100%" style={{ stopColor: "#1a1a60" }} />
            </linearGradient>
            <radialGradient id="glowL" cx="30%" cy="80%" r="70%" fx="25%" fy="85%">
              <stop offset="0%" style={{ stopColor: "#00ffff", stopOpacity: 0.9 }} />
              <stop offset="50%" style={{ stopColor: "#00aaff", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#002266", stopOpacity: 0.2 }} />
            </radialGradient>
            <radialGradient id="glowR" cx="70%" cy="80%" r="70%" fx="75%" fy="85%">
              <stop offset="0%" style={{ stopColor: "#00ffff", stopOpacity: 0.9 }} />
              <stop offset="50%" style={{ stopColor: "#00aaff", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#002266", stopOpacity: 0.2 }} />
            </radialGradient>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: "#0a0805" }} />
              <stop offset="30%" style={{ stopColor: "#1a1510" }} />
              <stop offset="50%" style={{ stopColor: "#252015" }} />
              <stop offset="70%" style={{ stopColor: "#1a1510" }} />
              <stop offset="100%" style={{ stopColor: "#0a0805" }} />
            </linearGradient>
            <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="6" dy="10" stdDeviation="18" floodColor="#000000" floodOpacity="0.35" />
            </filter>
            <clipPath id="clipLeftFore">
              <path d="M600,440 C580,420 540,360 480,280 C440,220 380,160 300,120 C220,80 140,100 100,160 C60,220 60,320 100,420 C140,520 220,600 320,640 C420,680 520,660 560,600 C580,560 595,500 600,440 Z" />
            </clipPath>
            <clipPath id="clipRightFore">
              <path d="M600,440 C620,420 660,360 720,280 C760,220 820,160 900,120 C980,80 1060,100 1100,160 C1140,220 1140,320 1100,420 C1060,520 980,600 880,640 C780,680 680,660 640,600 C620,560 605,500 600,440 Z" />
            </clipPath>
            <clipPath id="clipLeftHind">
              <path d="M600,480 C560,500 480,540 400,600 C340,650 280,700 240,700 C180,700 140,660 140,600 C140,540 180,480 260,440 C340,400 460,400 540,420 C580,440 600,460 600,480 Z" />
            </clipPath>
            <clipPath id="clipRightHind">
              <path d="M600,480 C640,500 720,540 800,600 C860,650 920,700 960,700 C1020,700 1060,660 1060,600 C1060,540 1020,480 940,440 C860,400 740,400 660,420 C620,440 600,460 600,480 Z" />
            </clipPath>
          </defs>

          <g filter="url(#shadow)">
            {/* LEFT FOREWING */}
            <g>
              <path d="M600,440 C580,420 540,360 480,280 C440,220 380,160 300,120 C220,80 140,100 100,160 C60,220 60,320 100,420 C140,520 220,600 320,640 C420,680 520,660 560,600 C580,560 595,500 600,440 Z" fill="url(#wingBlueL)" />
              <path d="M600,440 C580,420 540,360 480,280 C440,220 380,160 300,120 C220,80 140,100 100,160 C60,220 60,320 100,420 C140,520 220,600 320,640 C420,680 520,660 560,600 C580,560 595,500 600,440 Z" fill="url(#glowL)" opacity="0.7" />
              <g clipPath="url(#clipLeftFore)" stroke="#0a0a0a" fill="none" strokeLinecap="round">
                <path d="M600,450 C550,400 450,300 350,200 C280,140 200,100 120,100" strokeWidth="5" />
                <path d="M600,460 C540,420 420,340 300,260 C200,200 120,180 80,200" strokeWidth="4.5" />
                <path d="M600,475 C530,450 400,400 260,360 C160,330 90,340 70,380" strokeWidth="4" />
                <path d="M600,490 C520,480 380,460 240,460 C140,460 80,500 80,540" strokeWidth="3.5" />
                <path d="M600,510 C520,520 380,550 260,580 C180,600 130,620 120,620" strokeWidth="3" />
                <path d="M595,540 C520,560 400,600 320,630 C260,650 220,660 200,660" strokeWidth="2.5" />
                <path d="M580,570 C520,590 420,620 360,640" strokeWidth="2" />
                <path d="M450,300 C440,360 430,440 450,520" strokeWidth="2" />
                <path d="M320,260 C300,340 290,440 320,560" strokeWidth="2" />
                <path d="M200,280 C180,360 170,460 200,580" strokeWidth="1.5" />
                <path d="M380,340 C360,400 350,480 380,580" strokeWidth="1.5" />
                <path d="M500,340 C480,380 460,440 480,520" strokeWidth="1.5" />
                <path d="M260,320 C240,400 230,480 260,580" strokeWidth="1.5" />
                <path d="M140,340 C130,400 130,480 160,560" strokeWidth="1" />
              </g>
              <path d="M600,440 C580,420 540,360 480,280 C440,220 380,160 300,120 C220,80 140,100 100,160 C60,220 60,320 100,420 C140,520 220,600 320,640 C420,680 520,660 560,600 C580,560 595,500 600,440 Z" fill="none" stroke="#2a2040" strokeWidth="6" />
            </g>

            {/* RIGHT FOREWING */}
            <g>
              <path d="M600,440 C620,420 660,360 720,280 C760,220 820,160 900,120 C980,80 1060,100 1100,160 C1140,220 1140,320 1100,420 C1060,520 980,600 880,640 C780,680 680,660 640,600 C620,560 605,500 600,440 Z" fill="url(#wingBlueR)" />
              <path d="M600,440 C620,420 660,360 720,280 C760,220 820,160 900,120 C980,80 1060,100 1100,160 C1140,220 1140,320 1100,420 C1060,520 980,600 880,640 C780,680 680,660 640,600 C620,560 605,500 600,440 Z" fill="url(#glowR)" opacity="0.7" />
              <g clipPath="url(#clipRightFore)" stroke="#0a0a0a" fill="none" strokeLinecap="round">
                <path d="M600,450 C650,400 750,300 850,200 C920,140 1000,100 1080,100" strokeWidth="5" />
                <path d="M600,460 C660,420 780,340 900,260 C1000,200 1080,180 1120,200" strokeWidth="4.5" />
                <path d="M600,475 C670,450 800,400 940,360 C1040,330 1110,340 1130,380" strokeWidth="4" />
                <path d="M600,490 C680,480 820,460 960,460 C1060,460 1120,500 1120,540" strokeWidth="3.5" />
                <path d="M600,510 C680,520 820,550 940,580 C1020,600 1070,620 1080,620" strokeWidth="3" />
                <path d="M605,540 C680,560 800,600 880,630 C940,650 980,660 1000,660" strokeWidth="2.5" />
                <path d="M620,570 C680,590 780,620 840,640" strokeWidth="2" />
                <path d="M750,300 C760,360 770,440 750,520" strokeWidth="2" />
                <path d="M880,260 C900,340 910,440 880,560" strokeWidth="2" />
                <path d="M1000,280 C1020,360 1030,460 1000,580" strokeWidth="1.5" />
                <path d="M820,340 C840,400 850,480 820,580" strokeWidth="1.5" />
                <path d="M700,340 C720,380 740,440 720,520" strokeWidth="1.5" />
                <path d="M940,320 C960,400 970,480 940,580" strokeWidth="1.5" />
                <path d="M1060,340 C1070,400 1070,480 1040,560" strokeWidth="1" />
              </g>
              <path d="M600,440 C620,420 660,360 720,280 C760,220 820,160 900,120 C980,80 1060,100 1100,160 C1140,220 1140,320 1100,420 C1060,520 980,600 880,640 C780,680 680,660 640,600 C620,560 605,500 600,440 Z" fill="none" stroke="#2a2040" strokeWidth="6" />
            </g>

            {/* LEFT HINDWING */}
            <g>
              <path d="M600,480 C560,500 480,540 400,600 C340,650 280,700 240,700 C180,700 140,660 140,600 C140,540 180,480 260,440 C340,400 460,400 540,420 C580,440 600,460 600,480 Z" fill="url(#wingBlueL)" />
              <path d="M600,480 C560,500 480,540 400,600 C340,650 280,700 240,700 C180,700 140,660 140,600 C140,540 180,480 260,440 C340,400 460,400 540,420 C580,440 600,460 600,480 Z" fill="url(#glowL)" opacity="0.6" />
              <g clipPath="url(#clipLeftHind)" stroke="#0a0a0a" fill="none" strokeLinecap="round">
                <path d="M600,480 C500,520 360,580 260,640" strokeWidth="4" />
                <path d="M600,475 C480,500 340,540 200,580" strokeWidth="3.5" />
                <path d="M598,470 C460,480 320,500 180,540" strokeWidth="3" />
                <path d="M590,460 C460,460 320,470 200,500" strokeWidth="2.5" />
                <path d="M580,450 C480,440 360,440 260,460" strokeWidth="2" />
                <path d="M400,500 C380,560 360,620 360,680" strokeWidth="2" />
                <path d="M300,480 C280,540 260,600 260,660" strokeWidth="1.5" />
                <path d="M480,520 C460,570 440,630 440,680" strokeWidth="1.5" />
              </g>
              <path d="M600,480 C560,500 480,540 400,600 C340,650 280,700 240,700 C180,700 140,660 140,600 C140,540 180,480 260,440 C340,400 460,400 540,420 C580,440 600,460 600,480 Z" fill="none" stroke="#2a2040" strokeWidth="5" />
            </g>

            {/* RIGHT HINDWING */}
            <g>
              <path d="M600,480 C640,500 720,540 800,600 C860,650 920,700 960,700 C1020,700 1060,660 1060,600 C1060,540 1020,480 940,440 C860,400 740,400 660,420 C620,440 600,460 600,480 Z" fill="url(#wingBlueR)" />
              <path d="M600,480 C640,500 720,540 800,600 C860,650 920,700 960,700 C1020,700 1060,660 1060,600 C1060,540 1020,480 940,440 C860,400 740,400 660,420 C620,440 600,460 600,480 Z" fill="url(#glowR)" opacity="0.6" />
              <g clipPath="url(#clipRightHind)" stroke="#0a0a0a" fill="none" strokeLinecap="round">
                <path d="M600,480 C700,520 840,580 940,640" strokeWidth="4" />
                <path d="M600,475 C720,500 860,540 1000,580" strokeWidth="3.5" />
                <path d="M602,470 C740,480 880,500 1020,540" strokeWidth="3" />
                <path d="M610,460 C740,460 880,470 1000,500" strokeWidth="2.5" />
                <path d="M620,450 C720,440 840,440 940,460" strokeWidth="2" />
                <path d="M800,500 C820,560 840,620 840,680" strokeWidth="2" />
                <path d="M900,480 C920,540 940,600 940,660" strokeWidth="1.5" />
                <path d="M720,520 C740,570 760,630 760,680" strokeWidth="1.5" />
              </g>
              <path d="M600,480 C640,500 720,540 800,600 C860,650 920,700 960,700 C1020,700 1060,660 1060,600 C1060,540 1020,480 940,440 C860,400 740,400 660,420 C620,440 600,460 600,480 Z" fill="none" stroke="#2a2040" strokeWidth="5" />
            </g>

            {/* BODY */}
            <g>
              <ellipse cx="600" cy="460" rx="22" ry="45" fill="url(#bodyGrad)" />
              <g stroke="#333" strokeWidth="0.8" opacity="0.4" fill="none">
                <path d="M580,430 Q600,427 620,430" />
                <path d="M579,445 Q600,442 621,445" />
                <path d="M578,460 Q600,457 622,460" />
                <path d="M579,475 Q600,472 621,475" />
                <path d="M580,490 Q600,487 620,490" />
              </g>
              <ellipse cx="600" cy="540" rx="14" ry="40" fill="url(#bodyGrad)" />
              <g stroke="#444" strokeWidth="1" opacity="0.4" fill="none">
                <path d="M587,515 Q600,512 613,515" />
                <path d="M586,530 Q600,527 614,530" />
                <path d="M586,545 Q600,542 614,545" />
                <path d="M587,560 Q600,557 613,560" />
                <path d="M588,572 Q600,570 612,572" />
              </g>
              <ellipse cx="600" cy="408" rx="16" ry="18" fill="#0a0805" />
              <ellipse cx="588" cy="405" rx="9" ry="11" fill="#151008" />
              <ellipse cx="612" cy="405" rx="9" ry="11" fill="#151008" />
              <ellipse cx="585" cy="401" rx="3" ry="4" fill="#3a3020" opacity="0.4" />
              <ellipse cx="609" cy="401" rx="3" ry="4" fill="#3a3020" opacity="0.4" />
              <g stroke="#0a0805" strokeWidth="3" fill="none" strokeLinecap="round">
                <path d="M592,394 C575,360 555,310 540,260" />
                <path d="M608,394 C625,360 645,310 660,260" />
              </g>
              <ellipse cx="538" cy="256" rx="5" ry="8" fill="#0a0805" transform="rotate(-20,538,256)" />
              <ellipse cx="662" cy="256" rx="5" ry="8" fill="#0a0805" transform="rotate(20,662,256)" />
              <g stroke="#0a0805" strokeWidth="2.5" fill="none" strokeLinecap="round">
                <path d="M585,475 C560,490 530,520 505,555" />
                <path d="M615,475 C640,490 670,520 695,555" />
                <path d="M586,495 C555,520 520,560 490,610" />
                <path d="M614,495 C645,520 680,560 710,610" />
                <path d="M590,520 C565,555 535,605 510,665" />
                <path d="M610,520 C635,555 665,605 690,665" />
              </g>
            </g>
          </g>

          {/* Subtle highlight reflections */}
          <g fill="#ffffff" opacity="0.25">
            <ellipse cx="380" cy="320" rx="50" ry="20" transform="rotate(-40,380,320)" />
            <ellipse cx="820" cy="320" rx="50" ry="20" transform="rotate(40,820,320)" />
            <ellipse cx="320" cy="500" rx="30" ry="12" transform="rotate(-20,320,500)" />
            <ellipse cx="880" cy="500" rx="30" ry="12" transform="rotate(20,880,500)" />
          </g>
        </svg>
        </div>
      </div>
    </div>
  )
}
