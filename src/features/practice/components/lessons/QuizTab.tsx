"use client"

import { useState } from "react"

interface QuizQuestion {
  question: string
  options: string[]
  correct: number
  explanation: string
}

interface QuizResult {
  selected: number
  correct: boolean
  earned: number
}

interface QuizTabProps {
  quizzes?: QuizQuestion[]
  quizResults: Record<string, QuizResult | undefined>
  darkMode: boolean
  sea: string
  seaSoft: string
  ink: string
  muted: string
  line: string
  panel: string
  panel2: string
  onNavigateToReference: () => void
  onGrade: (index: number, choice: number) => void
}

interface QuizCardProps {
  number: number
  data: QuizQuestion
  darkMode: boolean
  panel: string
  panel2: string
  line: string
  ink: string
  muted: string
  sea: string
  seaSoft: string
  result: QuizResult | undefined
  onGrade: (choice: number) => void
}

function QuizCard({
  number,
  data,
  darkMode,
  panel,
  panel2,
  line,
  ink,
  muted,
  sea,
  seaSoft,
  result,
  onGrade,
}: QuizCardProps) {
  const [choice, setChoice] = useState<number | null>(
    result?.selected ?? null
  )

  const hasResult = Boolean(result)
  const isCorrect = result?.correct ?? false

  return (
    <div style={{
      padding: 18,
      border: `1px solid ${
        hasResult
          ? isCorrect
            ? "#55A982"
            : "#C94A42"
          : line
      }`,
      borderRadius: 13,
      background: panel,
    }}>
      <div style={{
        fontSize: 10.8,
        fontWeight: 900,
        color: sea,
        letterSpacing: ".12em",
        textTransform: "uppercase",
      }}>
        QUESTION {String(number).padStart(2, "0")} · 5 PTS
      </div>

      <p style={{
        margin: "9px 0 12px",
        color: ink,
        fontSize: 15.6,
        fontWeight: 750,
        lineHeight: 1.7,
      }}>
        {data.question}
      </p>

      {data.options.map((answer, index) => (
        <button
          key={answer}
          type="button"
          onClick={() => {
            if (!hasResult) setChoice(index)
          }}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            marginTop: 8,
            padding: 11,
            border: `1px solid ${
              choice === index
                ? hasResult
                  ? index === data.correct
                    ? "#55A982"
                    : "#C94A42"
                  : sea
                : line
            }`,
            borderRadius: 9,
            background:
              choice === index
                ? hasResult
                  ? index === data.correct
                    ? (darkMode ? "#123126" : "#ECF8F1")
                    : (darkMode ? "#321F1E" : "#FFF1EF")
                  : seaSoft
                : panel2,
            color: ink,
            cursor: hasResult ? "default" : "pointer",
            fontSize: 13.2,
          }}
        >
          {String.fromCharCode(65 + index)}. {answer}
        </button>
      ))}

      {!hasResult && (
        <button
          type="button"
          disabled={choice === null}
          onClick={() => {
            if (choice !== null) onGrade(choice)
          }}
          style={{
            marginTop: 13,
            border: "none",
            borderRadius: 9,
            padding: "10px 14px",
            background: choice === null ? "#78968D" : sea,
            color: "#fff",
            cursor: choice === null ? "not-allowed" : "pointer",
            fontSize: 12,
            fontWeight: 900,
          }}
        >
          Submit Answer ✓
        </button>
      )}

      {hasResult && (
        <div style={{
          marginTop: 13,
          padding: 13,
          borderRadius: 10,
          background: isCorrect
            ? (darkMode ? "#123126" : "#ECF8F1")
            : (darkMode ? "#321F1E" : "#FFF1EF"),
          color: muted,
          fontSize: 13.2,
          lineHeight: 1.75,
        }}>
          <strong style={{ color: isCorrect ? sea : "#C94A42" }}>
            {isCorrect
              ? "✓ Correct · 5/5 points"
              : "✕ Not quite · 0/5 points"}
          </strong>

          <div style={{ marginTop: 6 }}>
            {isCorrect
              ? data.explanation
              : `The correct answer is ${String.fromCharCode(65 + data.correct)}. ${data.explanation}`}
          </div>

          {!isCorrect && (
            <div style={{ marginTop: 7 }}>
              <strong>Why your choice was not correct:</strong>{" "}
              The selected option does not match the Python concept being
              tested. Re-read the explanation, then compare it with the
              answer you selected.
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function QuizTab({
  quizzes = [],
  quizResults,
  darkMode,
  sea,
  seaSoft,
  ink,
  muted,
  line,
  panel,
  panel2,
  onNavigateToReference,
  onGrade,
}: QuizTabProps) {
  const totalPoints = quizzes.length * 5

  const earnedPoints = quizzes.reduce(
    (sum, _, index) =>
      sum + (quizResults[String(index)]?.earned ?? 0),
    0
  )

  const gradedCount = quizzes.filter(
    (_, index) => Boolean(quizResults[String(index)])
  ).length

  return (
    <section style={{ marginTop: 25 }}>
      <div style={{
        fontSize: 10.8,
        fontWeight: 900,
        letterSpacing: ".14em",
        color: sea,
        textTransform: "uppercase",
      }}>
        QUIZ · GRADED CHECKPOINT
      </div>

      <h2 style={{
        fontSize: 24,
        margin: "8px 0 7px",
        color: ink,
      }}>
        Check your understanding
      </h2>

      <p style={{
        color: muted,
        fontSize: 14.4,
        lineHeight: 1.75,
        margin: 0,
        maxWidth: 780,
      }}>
        Choose an answer and submit it. Every question is worth 5 points.
        You will immediately see an explanation for both correct and
        incorrect answers. Nothing is locked if you make a mistake.
      </p>

      <div style={{
        marginTop: 18,
        padding: 16,
        border: `1px solid ${line}`,
        borderRadius: 13,
        background: panel,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
        flexWrap: "wrap",
      }}>
        <div>
          <div style={{
            fontSize: 10.8,
            fontWeight: 900,
            color: sea,
            letterSpacing: ".12em",
            textTransform: "uppercase",
          }}>
            FIRST CONTACT QUIZ SCORE
          </div>

          <div style={{
            marginTop: 5,
            fontSize: 21.6,
            fontWeight: 900,
            color: ink,
          }}>
            {earnedPoints} / {totalPoints}
          </div>
        </div>

        <div style={{ color: muted, fontSize: 13.2 }}>
          {gradedCount} / {quizzes.length} questions graded
        </div>
      </div>

      <div style={{
        display: "grid",
        gap: 12,
        marginTop: 16,
      }}>
        {quizzes.map((item, index) => (
          <QuizCard
            key={`quiz-${index}`}
            number={index + 1}
            data={item}
            result={quizResults[String(index)]}
            onGrade={(choice) => onGrade(index, choice)}
            darkMode={darkMode}
            panel={panel}
            panel2={panel2}
            line={line}
            ink={ink}
            muted={muted}
            sea={sea}
            seaSoft={seaSoft}
          />
        ))}
      </div>

      <div
        id="quiz-navigation-footer"
        data-navigation-footer="true"
        style={{
          display: "flex",
          justifyContent: "flex-start",
          marginTop: 30,
          paddingTop: 20,
          paddingBottom: 20,
          borderTop: `1px solid ${line}`,
        }}
      >
        <button
          type="button"
          onClick={onNavigateToReference}
          style={{
            border: "none",
            borderRadius: 10,
            padding: "13px 20px",
            background: sea,
            color: "#fff",
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 900,
            letterSpacing: ".02em",
            boxShadow: "0 6px 18px rgba(8, 111, 94, .18)",
          }}
        >
          Move To References →
        </button>
      </div>
    </section>
  )
}
