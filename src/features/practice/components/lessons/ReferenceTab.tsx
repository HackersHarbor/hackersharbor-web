"use client"

interface ReferenceTabProps {
  darkMode: boolean
  sea: string
  ink: string
  muted: string
  line: string
  panel: string
}

const referenceItems = [
  {
    title: "Instructions",
    text: "Python programs are made from precise instructions that tell the computer what action to perform.",
    example: 'print("Hello, Harbor")',
  },
  {
    title: "Syntax",
    text: "Syntax is the shape and structure Python expects before it can understand an instruction.",
    example: 'print("Harbor online")',
  },
  {
    title: "Values",
    text: "Values are the pieces of information Python works with, such as numbers, text, and Boolean values.",
    example: '42 · "Harbor" · True',
  },
  {
    title: "Expressions",
    text: "An expression is something Python can evaluate to produce a value.",
    example: "10 + 5  →  15",
  },
  {
    title: "Execution",
    text: "When Python runs a program, it evaluates instructions and produces results step by step.",
    example: "instruction → evaluation → result",
  },
  {
    title: "Errors",
    text: "Errors are signals that Python could not interpret or execute an instruction as written.",
    example: "read the error → find the line → fix the cause",
  },
  {
    title: "Prediction",
    text: "Predicting the output before running code helps you build a mental model of Python execution.",
    example: "What will this print?",
  },
  {
    title: "Reading Code",
    text: "Before changing code, identify what each part is doing: the action, the values, and the expected result.",
    example: "print(10 + 5)",
  },
]

export default function ReferenceTab({
  darkMode,
  sea,
  ink,
  muted,
  line,
  panel,
}: ReferenceTabProps) {
  return (
    <section style={{
      marginTop: 25,
      paddingBottom: 50,
    }}>
      <div style={{
        maxWidth: 900,
        margin: "0 auto",
      }}>
        <div style={{
          fontSize: 10.8,
          letterSpacing: 1.6,
          fontWeight: 900,
          color: sea,
          textTransform: "uppercase",
          marginBottom: 10,
        }}>
          FIRST CONTACT · QUICK REFERENCE
        </div>

        <h2 style={{
          margin: 0,
          fontSize: 36,
          lineHeight: 1.12,
          letterSpacing: "-.03em",
          color: ink,
        }}>
          Python Foundations Reference
        </h2>

        <p style={{
          margin: "12px 0 26px",
          maxWidth: 760,
          color: muted,
          fontSize: 15.6,
          lineHeight: 1.75,
        }}>
          A compact reference for the ideas you just explored in
          First Contact. Use it to refresh a concept, check a
          definition, or jump back into the lesson without leaving
          the learning path.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 12,
        }}>
          {referenceItems.map((item) => (
            <div
              key={item.title}
              style={{
                padding: 18,
                background: panel,
                border: `1px solid ${line}`,
                borderRadius: 12,
                minHeight: 132,
                boxSizing: "border-box",
              }}
            >
              <div style={{
                fontSize: 16.8,
                fontWeight: 900,
                marginBottom: 8,
                color: ink,
              }}>
                {item.title}
              </div>

              <div style={{
                color: muted,
                fontSize: 13.2,
                lineHeight: 1.65,
                marginBottom: 12,
              }}>
                {item.text}
              </div>

              <code style={{
                display: "block",
                padding: "8px 10px",
                borderRadius: 8,
                background: darkMode ? "#0C211C" : "#F1F7F4",
                color: darkMode ? "#C9E7DD" : ink,
                fontSize: 12,
                fontWeight: 700,
                overflowX: "auto",
              }}>
                {item.example}
              </code>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 22,
          padding: 17,
          borderRadius: 12,
          background: darkMode ? "#102A25" : "#EAF6F1",
          border: `1px solid ${darkMode ? "#1B5146" : "#C9E8DC"}`,
          color: darkMode ? "#B9D9CF" : "#27584B",
          fontSize: 13.2,
          lineHeight: 1.7,
        }}>
          <strong>Remember:</strong> the reference is here to
          support exploration, not replace it. When something feels
          unclear, return to the lesson, open the Harbor Console,
          change the code, and see what Python actually does.
        </div>
      </div>
    </section>
  )
}
