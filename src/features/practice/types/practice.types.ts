
export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type LessonLevel = 'BEGINNER' | 'INTERMEDIATE' | 'HARD'

export type Problem = {
  id: number
  title: string
  difficulty: Difficulty
  category: string
  description: string
  example: string
  expectedOutput: string
  starterCode: string
  tags: string[]
}

export type CurriculumLesson = {
  number: number
  title: string
  focus: string
  level: LessonLevel
  problemId?: number
}

/* -------------------------------------------------------------------------- */
/* Shared teaching structures                                                 */
/* -------------------------------------------------------------------------- */

export type TeachingGuideQuestion = {
  question: string
  options: string[]
  correct: number
  explanation: string

  /** Explains why each individual option is correct or incorrect. */
  optionExplanations?: string[]
}

export type TeachingCodeBreakdown = {
  part: string
  meaning: string
}

export type TeachingLine = {
  code: string
  explanation: string
  result?: string
}

export type TeachingKeyTerm = {
  term: string
  meaning: string
  example?: string
}

export type TeachingGuidedStep = {
  number: number
  title: string
  instruction: string
  code?: string
  explanation: string
  expectedOutput?: string
  whyItMatters?: string
  checkpoint?: string
}

export type TeachingCommonMistake = {
  code: string
  problem: string
  fix: string
  explanation?: string
}

export type TeachingExample = {
  title: string
  code: string
  explanation: string

  /** The exact output learners should see after running the example. */
  expectedOutput?: string

  /** Explains the example one line at a time. */
  lineByLine?: TeachingLine[]

  /** Explains what Python does while executing the example. */
  whatPythonDoes?: string

  /** A small change the learner can make after understanding the example. */
  tryIt?: string

  /** What the learner should predict before running the code. */
  prediction?: string

  /** A gentle first clue for understanding the example. */
  hint?: string

  /** Progressive hints, from a gentle clue to a more specific explanation. */
  guidedHints?: string[]

  /** Explains why the code works. */
  whyItWorks?: string

  /** A likely mistake related to this particular example. */
  commonMistake?: TeachingCommonMistake
}

export type TeachingExercise = {
  title: string
  prompt: string
  hint: string
  expected?: string
  starterCode?: string
  points?: number

  /** Optional sequence of small hints, revealed progressively. */
  guidedHints?: string[]

  /** Explains why a correct solution works. */
  correctExplanation?: string

  /** Explains what to reconsider when the solution is incorrect. */
  incorrectExplanation?: string

  /** Optional complete worked solution for learning after an attempt. */
  solution?: string

  /** Explains the solution line by line. */
  solutionBreakdown?: TeachingLine[]

  /** Optional prerequisite concepts needed for this exercise. */
  prerequisites?: string[]
}

export type TeachingPlayground = {
  title: string
  goal: string
  code: string
  predict?: string
  change?: string
  notice?: string
  expectedOutput?: string
  walkthrough?: TeachingLine[]
}

export type TeachingReferenceEntry = {
  title: string
  description: string
  syntax?: string
  example?: string
  expectedOutput?: string
  details?: string[]
  commonMistakes?: TeachingCommonMistake[]
}

export type TeachingReference = {
  title: string
  introduction: string
  entries: TeachingReferenceEntry[]
  quickRules?: string[]
  vocabulary?: TeachingKeyTerm[]
  relatedLessons?: number[]
}

export type TeachingGuide = {
  /* ------------------------------------------------------------------------ */
  /* Lesson introduction                                                      */
  /* ------------------------------------------------------------------------ */

  question: string
  why: string
  opening?: string

  /** What the learner should be able to do by the end of the lesson. */
  learningObjectives?: string[]

  /** Concepts that should be understood before beginning this lesson. */
  prerequisites?: string[]

  /** Important vocabulary introduced in this lesson. */
  keyTerms?: TeachingKeyTerm[]

  /* ------------------------------------------------------------------------ */
  /* Learn tab                                                                */
  /* ------------------------------------------------------------------------ */

  /** Existing high-level lesson walkthrough. */
  steps: string[]

  /** More detailed, individually explained steps for spoon-fed teaching. */
  guidedSteps?: TeachingGuidedStep[]

  code: string
  whatPythonDoes: string

  codeBreakdown?: TeachingCodeBreakdown[]

  sourceVsResult?: {
    source: string
    result: string
    explanation: string
  }

  values?: {
    title: string
    examples: {
      code: string
      explanation: string
    }[]
  }

  execution?: {
    title: string
    code: string
    walkthrough: string[]
  }

  experiment?: {
    title: string
    instructions: string
    code: string
    observation: string
  }

  breakIt?: {
    title: string
    code: string
    prompt: string
    explanation: string
  }

  commonMistakes?: TeachingCommonMistake[]

  readCode?: {
    title: string
    code: string
    prompt: string
    answer: string
    explanation: string
  }

  /** Existing legacy answer and explanation fields. */
  answer?: string
  explanation?: string
  nextIdea?: string

  /** Existing Learn tab exercise. */
  exercise:
    | string
    | {
        title: string
        prompt: string
        answer: string
        explanation: string
      }

  /** Existing prediction question. */
  prediction: TeachingGuideQuestion

  /* ------------------------------------------------------------------------ */
  /* Examples tab                                                             */
  /* ------------------------------------------------------------------------ */

  examples?: TeachingExample[]

  /* ------------------------------------------------------------------------ */
  /* Exercises tab                                                            */
  /* ------------------------------------------------------------------------ */

  exercises?: TeachingExercise[]

  additionalExercises?: {
    title: string
    prompt: string
    hint: string
    expected?: string
    starterCode?: string
    solution?: string
    explanation?: string
  }[]

  /* ------------------------------------------------------------------------ */
  /* Quiz tab                                                                 */
  /* ------------------------------------------------------------------------ */

  quiz: TeachingGuideQuestion
  quizzes?: TeachingGuideQuestion[]

  /* ------------------------------------------------------------------------ */
  /* Interactive practice                                                     */
  /* ------------------------------------------------------------------------ */

  playgrounds?: TeachingPlayground[]

  /* ------------------------------------------------------------------------ */
  /* Deeper Learn tab content                                                 */
  /* ------------------------------------------------------------------------ */

  deepDive?: {
    title: string
    body: string
    code?: string
    breakdown?: TeachingCodeBreakdown[]
    whatPythonDoes?: string
    tryIt?: string
    expectedOutput?: string
    lineByLine?: TeachingLine[]
  }[]

  /* ------------------------------------------------------------------------ */
  /* Reference tab                                                            */
  /* ------------------------------------------------------------------------ */

  reference?: TeachingReference

  /* ------------------------------------------------------------------------ */
  /* Existing optional teaching content                                      */
  /* ------------------------------------------------------------------------ */

  questionBreakdown?: TeachingLine[]
  recap?: string[]
  checkpoints?: TeachingGuideQuestion[]

  /** Keep compatibility with existing lesson-specific fields. */
  [key: string]: any
}

export type DifficultyColorMap = Record<Difficulty, string>
