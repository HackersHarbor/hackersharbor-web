"use client"

import Link from "next/link"
import Image from "next/image"

interface PracticeHeaderProps {
  progress: number
  darkMode: boolean
  sea: string
  ink: string
  muted: string
  line: string
  panel: string
  panel2: string
  onToggleTheme: () => void
}

export default function PracticeHeader({
  progress,
  darkMode,
  sea,
  ink,
  muted,
  line,
  panel,
  panel2,
  onToggleTheme,
}: PracticeHeaderProps) {
  return (
    <header
      style={{
        height: 68,
        minHeight: 0,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "0 24px",
        background: panel,
        borderBottom: `1px solid ${line}`,
        position: "relative",
        zIndex: 20,
      }}
    >
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          textDecoration: "none",
          color: ink,
          minWidth: 188,
        }}
      >
        <Image
          src="/logo.png"
          alt="HackersHarbor"
          width={36}
          height={36}
        />
        <span style={{ fontWeight: 750, letterSpacing: "-0.5px" }}>
          Hackers<span style={{ color: sea }}>Harbor</span>
        </span>
      </Link>

      <div
        aria-hidden="true"
        style={{
          height: 30,
          width: 1,
          background: line,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        <span
          style={{
            fontSize: 12,
            letterSpacing: "1.6px",
            textTransform: "uppercase",
            color: muted,
            fontWeight: 750,
          }}
        >
          The Learning Deck
        </span>

        <span style={{ fontSize: 15.6, fontWeight: 650 }}>
          Python • Practice Voyage
        </span>
      </div>

      <div style={{ flex: 1 }} />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 13.2,
          color: muted,
          whiteSpace: "nowrap",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "#29A36A",
            boxShadow: "0 0 0 4px rgba(41,163,106,.10)",
          }}
        />
        Learning progress {progress}%
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label="Toggle color theme"
        title={darkMode ? "Switch to light theme" : "Switch to dark theme"}
        style={{
          width: 38,
          height: 38,
          borderRadius: 11,
          border: `1px solid ${line}`,
          background: panel2,
          color: ink,
          cursor: "pointer",
          fontSize: 18,
          flexShrink: 0,
        }}
      >
        {darkMode ? "☼" : "◐"}
      </button>

      <Link
        href="/dashboard"
        style={{
          textDecoration: "none",
          color: "#fff",
          background: sea,
          padding: "10px 14px",
          borderRadius: 10,
          fontSize: 13.2,
          fontWeight: 750,
          whiteSpace: "nowrap",
        }}
      >
        Dashboard
      </Link>
    </header>
  )
}
