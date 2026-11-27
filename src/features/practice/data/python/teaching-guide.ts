import type { TeachingGuide } from '../../types/practice.types'

/**
 * Python teaching content keyed by the current curriculum lesson number.
 * Legacy material is retained only where its topic matches the current lesson.
 * Newly authored entries fill topics that were absent from the legacy guide.
 */
const rawTeachingGuide: Record<number, TeachingGuide> = {
  1: {
    exercises: [
      { title: `01 · Send a Harbor status message`, prompt: `Write Python that prints exactly: Harbor online`, hint: `Use print() with a string.`, expected: `Harbor online`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Your program is correct because print() displays the string value exactly as requested.', incorrectExplanation: 'The output did not match the target. Check that you used print() and that the text, spelling, capitalization, and spaces are exactly `Harbor online`.' },
      { title: `02 · Print your first number`, prompt: `Print the number 42. Do not put quotation marks around it.`, hint: `A number and a string containing a number are different values.`, expected: `42`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. 42 is an integer value, so Python prints the numeric value without quotation marks.', incorrectExplanation: 'The expected output is 42. Make sure you are printing the integer 42 rather than a different number or the text `42` with extra characters.' },
      { title: `03 · Calculate before printing`, prompt: `Print the result of 7 + 8.`, hint: `Let Python perform the addition instead of typing the result directly.`, expected: `15`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. Python evaluates 7 + 8 first, producing 15, and print() displays that result.', incorrectExplanation: 'Python should calculate 7 + 8 and produce 15. Check the arithmetic expression and make sure you are printing its result rather than a different value.' },
      { title: `04 · Join two strings`, prompt: `Use + to join the strings "Harbor" and "Ready" with no space between them.`, hint: `String + string creates one longer string.`, expected: `HarborReady`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. When both operands are strings, + concatenates them, producing `HarborReady`.', incorrectExplanation: 'The target is `HarborReady`. Make sure both pieces are strings and that you use + without adding an unwanted space.' },
      { title: `05 · Create a two-line announcement`, prompt: `Print Harbor on the first line and Console on the second line.`, hint: `Use two print statements, or use a newline escape sequence.`, expected: `Harbor\nConsole`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. The two output lines appear in the required order: Harbor first, then Console.', incorrectExplanation: 'The required output has exactly two lines. Check the order and make sure Harbor and Console are separated by a newline.' },
      { title: `06 · Report a Boolean`, prompt: `Print the Boolean value True.`, hint: `True is a Python value, not the string "True".`, expected: `True`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: "Correct. True is Python's Boolean value, not a quoted string.", incorrectExplanation: 'The expected output is the Boolean value True. Check capitalization and make sure you did not turn it into a different value.' },
      { title: `07 · Report a false state`, prompt: `Print the Boolean value False.`, hint: `Boolean literals are written True and False with capital first letters.`, expected: `False`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: "Correct. False is Python's Boolean value for a false state.", incorrectExplanation: 'The expected output is False. Python Boolean literals use a capital first letter: `False`.' },
      { title: `08 · Print a sentence`, prompt: `Print exactly: The Harbor is ready`, hint: `The spaces inside the quotation marks are part of the string.`, expected: `The Harbor is ready`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. print() displays the complete string, including the spaces inside it.', incorrectExplanation: 'The target sentence is exactly `The Harbor is ready`. Check every word, capitalization, and space.' },
      { title: `09 · Use multiple print values`, prompt: `Use one print() call to display Dock Open with one space between the words.`, hint: `print() can receive more than one value and separates them with spaces by default.`, expected: `Dock Open`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. print() separates multiple arguments with a space by default, giving `Dock Open`.', incorrectExplanation: 'The target is `Dock Open` with one space. Check that you supplied the two values to print() in the correct order.' },
      { title: `10 · Divide two numbers`, prompt: `Print the result of 20 / 5.`, hint: `Ask Python to perform the division.`, expected: `4.0`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: "Correct. Python's / operator performs true division, so 20 / 5 evaluates to 4.0.", incorrectExplanation: 'The expected result is 4.0. Check that you used / for division and that both numbers are 20 and 5.' },
      { title: `11 · Use parentheses to control order`, prompt: `Print the result of (2 + 3) * 4.`, hint: `The parentheses make 2 + 3 happen before the multiplication.`, expected: `20`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. Parentheses force 2 + 3 to happen first, giving 5, and then 5 * 4 gives 20.', incorrectExplanation: 'The target is 20. Parentheses must make 2 + 3 happen before the multiplication.' },
      { title: `12 · Observe operator precedence`, prompt: `Print the result of 2 + 3 * 4 without changing the expression.`, hint: `Multiplication is evaluated before addition here.`, expected: `14`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. Python evaluates 3 * 4 before adding 2, so the expression produces 14.', incorrectExplanation: 'The target is 14. Do not change the expression: multiplication has higher precedence than addition here.' },
      { title: `13 · Make a comment, then execute`, prompt: `Add a comment explaining the program, then print exactly: READY`, hint: `Start a comment with #. The comment itself should not appear in output.`, expected: `READY`, starterCode: `# Explain what your program does here\n`, points: 5, correctExplanation: 'Correct. Python ignores the comment during execution and prints READY.', incorrectExplanation: 'The comment should not create output. Make sure your executable code prints exactly `READY` and your comment begins with #.' },
      { title: `14 · Print three values in order`, prompt: `Print Harbor, Python, Online as three separate lines.`, hint: `Three print() calls make the order obvious.`, expected: `Harbor\nPython\nOnline`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. The three print() calls create three lines in the required order.', incorrectExplanation: 'The expected output has Harbor, Python, and Online on separate lines and in that order. Check each print() call.' },
      { title: `15 · Multiply a value`, prompt: `Print the result of 6 * 7.`, hint: `Use the multiplication operator * inside print().`, expected: `42`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. 6 * 7 evaluates to 42, which print() displays.', incorrectExplanation: 'The expected result is 42. Check that you used multiplication and the values 6 and 7.' },
      { title: `16 · Subtract a value`, prompt: `Print the result of 30 - 12.`, hint: `Use the subtraction operator - inside the expression.`, expected: `18`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. 30 - 12 evaluates to 18.', incorrectExplanation: 'The target is 18. Check the subtraction operator and make sure the expression is 30 - 12.' },
      { title: `17 · Build one message from three strings`, prompt: `Use string concatenation to print exactly: HarborConsole.`, hint: `Join "Harbor" and "Console" with +.`, expected: `HarborConsole`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. String concatenation joins the text into the single value `HarborConsole`.', incorrectExplanation: 'The output must be exactly `HarborConsole`. Check the spelling and make sure no extra spaces are introduced.' },
      { title: `18 · Put a newline inside one string`, prompt: `Use one print() call to display Online on the first line and Again on the second.`, hint: `The escape sequence \\n represents a newline inside a string.`, expected: `Online\nAgain`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. The newline escape sequence separates Online and Again into two output lines.', incorrectExplanation: 'The required output has Online and Again on separate lines. Check that the string contains the newline escape sequence `\\n`.' },
      { title: `19 · Compare text and numbers`, prompt: `Print 34 on the first line by joining "3" and "4", then print 7 on the second line by adding 3 + 4.`, hint: `The first expression uses strings; the second uses integers.`, expected: `34\n7`, starterCode: `# Write your solution below\n`, points: 5, correctExplanation: 'Correct. Joining the strings `3` and `4` produces 34, while adding the integers 3 and 4 produces 7.', incorrectExplanation: 'This exercise deliberately contrasts strings and integers. The first line must be 34 and the second must be 7; check which values are quoted.' },
      { title: `20 · Final First Contact challenge`, prompt: `Write a four-line status report: HARBOR, ONLINE, PYTHON, READY — one word per line.`, hint: `Use four print statements or one string containing three newline escapes.`, expected: `HARBOR\nONLINE\nPYTHON\nREADY`, starterCode: `# First Contact challenge\n# Write your solution below\n`, points: 5, correctExplanation: 'Correct. Your four-line status report matches the requested order and demonstrates precise control over output.', incorrectExplanation: 'The required four lines are HARBOR, ONLINE, PYTHON, READY. Check the order, spelling, capitalization, and line breaks.' }
    ],
    examples: [
      { title: `Hello, Harbor`, code: `print("Hello, Harbor")`, explanation: `print() displays the text value you give it. This is one of the smallest complete Python programs.`, whatPythonDoes: `Python recognizes print as a function call, evaluates the string, and sends the characters to the console.`, tryIt: `Change the message to your own greeting.` },
      { title: `A number is a value too`, code: `print(42)`, explanation: `42 is an integer value. Because it is not inside quotation marks, Python treats it as a number rather than text.`, whatPythonDoes: `Python evaluates the integer 42 and gives that value to print().`, tryIt: `Replace 42 with another whole number and predict the output.` },
      { title: `Text and numbers are different`, code: `print("42")`, explanation: `"42" looks like a number to us, but the quotation marks make it a string containing two characters.`, whatPythonDoes: `Python creates a string value containing the characters 4 and 2, then print() displays it.`, tryIt: `Compare this with print(42).` },
      { title: `Python can calculate`, code: `print(10 + 5)`, explanation: `An expression can be evaluated before its result is displayed. Here Python performs numeric addition.`, whatPythonDoes: `Python evaluates 10 + 5 to 15, then passes 15 to print().`, tryIt: `Change one number and predict the new result.` },
      { title: `The same + can join text`, code: `print("10" + "5")`, explanation: `With strings, + means concatenation: joining one piece of text to another.`, whatPythonDoes: `Python combines the two strings into the new string "105".`, tryIt: `Try joining two words instead.` },
      { title: `One instruction after another`, code: `print("A")\nprint("B")\nprint("C")`, explanation: `Simple Python programs normally execute statements in source order from top to bottom.`, whatPythonDoes: `Python executes the first print, then the second, then the third.`, tryIt: `Move C to the first line and predict the output.` },
      { title: `Change only the value`, code: `print("Harbor online")`, explanation: `The instruction stays the same while the value can change. This is a useful way to experiment without changing several things at once.`, whatPythonDoes: `Python calls print() with the new string value.`, tryIt: `Change only the message.` },
      { title: `Parentheses have a job`, code: `print("Ready")`, explanation: `The parentheses show that print is being called and contain the value being passed to it.`, whatPythonDoes: `Python parses print("Ready") as a function call with one argument.`, tryIt: `Remove the closing parenthesis and read the resulting error.` },
      { title: `Quotation marks define text`, code: `print("Dock open")`, explanation: `Quotation marks tell Python where a string literal begins and ends.`, whatPythonDoes: `Python reads everything between the matching quotation marks as one string value.`, tryIt: `Change the text while keeping both quotation marks.` },
      { title: `A boolean is a value`, code: `print(True)`, explanation: `True is a Boolean value representing a truth state. It is not the same thing as the string "True".`, whatPythonDoes: `Python evaluates the Boolean object True and print() displays its representation.`, tryIt: `Try print(False).` },
      { title: `True versus "True"`, code: `print(True)\nprint("True")`, explanation: `The first line uses a Boolean value; the second uses text. They look similar when displayed but have different meanings to Python.`, whatPythonDoes: `Python creates two different kinds of values and prints each one.`, tryIt: `Change the text but leave the Boolean unchanged.` },
      { title: `Division produces a value`, code: `print(20 / 4)`, explanation: `The expression is evaluated before print() receives its result.`, whatPythonDoes: `Python divides 20 by 4 and produces the numeric result 5.0.`, tryIt: `Try a division that does not divide evenly and predict the result.` },
      { title: `Expressions can be combined`, code: `print(2 + 3 * 4)`, explanation: `Python evaluates the expression according to its operator rules before displaying the result.`, whatPythonDoes: `Multiplication is evaluated before addition, so the expression becomes 2 + 12 and then 14.`, tryIt: `Add parentheses and predict how the result changes.` },
      { title: `Parentheses can change meaning`, code: `print((2 + 3) * 4)`, explanation: `Parentheses can explicitly control the order in which parts of an expression are evaluated.`, whatPythonDoes: `Python evaluates 2 + 3 first, producing 5, then multiplies by 4 to produce 20.`, tryIt: `Compare this with print(2 + 3 * 4).` },
      { title: `A comment is not an instruction`, code: `# Harbor check\nprint("READY")`, explanation: `A comment is written for humans and is ignored by Python during normal execution.`, whatPythonDoes: `Python skips the comment and executes the print statement.`, tryIt: `Write your own comment above the print call.` },
      { title: `Whitespace can improve reading`, code: `print("Harbor")\n\nprint("Online")`, explanation: `Blank lines can make related instructions easier for humans to read without changing these two statements' meaning.`, whatPythonDoes: `Python executes the two print calls in order; the blank line does not become output.`, tryIt: `Add another blank line and predict whether the output changes.` },
      { title: `Strings can contain spaces`, code: `print("Harbor Console online")`, explanation: `Spaces inside quotation marks are part of the string value.`, whatPythonDoes: `Python keeps the characters, including the spaces, inside the string and print() displays them.`, tryIt: `Change the spacing inside the message.` },
      { title: `Escape a special character`, code: `print("Harbor\\nOnline")`, explanation: `The escape sequence \\n represents a newline inside a string, so one string can produce output across multiple lines.`, whatPythonDoes: `Python interprets \\n as a newline character when the string is processed for output.`, tryIt: `Add another \\n and predict the three output lines.` },
      { title: `Combine values before printing`, code: `print("Dock", "Open")`, explanation: `print() can receive multiple values. By default it separates them with a space.`, whatPythonDoes: `Python evaluates both strings and print() writes them with a separator between them.`, tryIt: `Add a third value.` },
      { title: `Predict before you run`, code: `print("3" + "4")\nprint(3 + 4)`, explanation: `This example deliberately places two similar-looking expressions side by side so you can predict how their different value types affect the result.`, whatPythonDoes: `The first expression concatenates strings and produces "34"; the second performs numeric addition and produces 7.`, tryIt: `Write down both outputs before pressing Run.` }
    ],
    opening: `Every Python program begins with a surprisingly simple act: you have an idea in your head, and you need to turn that idea into instructions a computer can follow without guessing. Python is the bridge between those two worlds. In this first contact, you are not learning a bag of commands. You are learning how to read code as a sequence of precise instructions, how Python recognises the structure of those instructions, how values move through them, and how an instruction becomes an observable result. Once this mental model is clear, variables, conditions, loops, functions, and data structures stop feeling like unrelated features. They become different ways of describing what a program should do.`,
    deepDive: [
      { title: `1 · From an idea to an instruction`, body: `Imagine saying, “Tell the Harbor that the system is ready.” A person can infer what you mean. A computer cannot. It needs a form that is precise enough to execute. Python lets you express the idea as an instruction such as print("HARBOR READY"). Programming is not primarily about memorising words; it is about translating an intention into exact instructions.`, code: `print("HARBOR READY")`, breakdown: [{ part: `print`, meaning: `The function being asked to display a value.` }, { part: `( )`, meaning: `The parentheses mark the function call and contain the argument.` }, { part: `"HARBOR READY"`, meaning: `A string value representing text.` }], whatPythonDoes: `Python recognises a call to the built-in print function, evaluates the string value, and gives that value to print, which writes the characters to the console.`, tryIt: `Change only the message. Predict the result before running it.` },
      { title: `2 · Source code is not the result`, body: `Source code is the instruction you wrote. Output is evidence of what happened after Python executed that instruction. Keeping these separate makes debugging much easier: you can ask what you told Python to do and, separately, what Python actually produced.`, code: `print("Dock open")`, breakdown: [{ part: `source code`, meaning: `The instruction written by the programmer.` }, { part: `output`, meaning: `The visible result produced after execution.` }], whatPythonDoes: `Python executes the instruction; the print function produces the visible text. The source line itself is not the output.`, tryIt: `Replace the message with your own and predict the output.` },
      { title: `3 · Syntax is the shape of an instruction`, body: `Syntax is the set of structural rules Python uses to recognise valid code. Think of it as grammar for instructions. Missing a quotation mark or parenthesis can make an instruction impossible to parse. Syntax is not decoration; it is how Python knows where parts of an instruction begin and end.`, code: `print("Ready")`, breakdown: [{ part: `print`, meaning: `The built-in function name.` }, { part: `( )`, meaning: `The boundaries of the function call.` }, { part: `"Ready"`, meaning: `A complete string literal.` }], whatPythonDoes: `Python must parse the structure before it can execute the statement. If the structure is incomplete, normal execution cannot begin.`, tryIt: `Remove the closing parenthesis, run it, and use the error as evidence.` },
      { title: `4 · Values are what instructions work with`, body: `Programs become useful when instructions can work with information. That information is represented by values: numbers, text, True and False, collections, and many other objects. A value is not merely something displayed on screen; it is something Python can store, pass, compare, transform, or use in a decision.`, code: `print(42)\nprint("42")`, breakdown: [{ part: `42`, meaning: `An integer value.` }, { part: `"42"`, meaning: `A string containing two characters.` }], whatPythonDoes: `Python treats these as different kinds of values. They can look similar when printed, but their types affect which operations are valid and what those operations mean.`, tryIt: `Change both values to 7 and "7", then try operations with each.` },
      { title: `5 · The same symbol can mean different things`, body: `Python does not decide an operation's meaning from the symbol alone. It considers the values involved. That is why + can perform arithmetic addition or string concatenation. Syntax and values work together to give code meaning.`, code: `print(10 + 5)\nprint("10" + "5")`, breakdown: [{ part: `10 + 5`, meaning: `Numeric addition.` }, { part: `"10" + "5"`, meaning: `Joining two strings.` }], whatPythonDoes: `The first expression produces 15. The second produces the string 105. The operator is the same, but the values give it its meaning.`, tryIt: `Try 10 + "5". Predict why Python rejects it before you run it.` },
      { title: `6 · Expressions are little questions Python can answer`, body: `An expression is code Python can evaluate to produce a value. 4 + 3 asks for an addition result. "A" + "B" asks for a new string. Larger programs are built by combining these small evaluations into useful instructions.`, code: `print(4 + 3)\nprint("A" + "B")\nprint(20 / 4)`, breakdown: [{ part: `4 + 3`, meaning: `An expression whose result is 7.` }, { part: `"A" + "B"`, meaning: `An expression whose result is "AB".` }, { part: `20 / 4`, meaning: `An expression whose result is 5.0.` }], whatPythonDoes: `Python evaluates each expression and then passes its resulting value to print.`, tryIt: `Write three expressions whose results you can predict without running them.` },
      { title: `7 · Execution is a journey through instructions`, body: `For a simple sequence of statements, Python normally moves through the source from top to bottom. This gives a program a timeline. Later, conditions and loops will change that path, but the basic idea remains: Python is continually determining which instruction comes next.`, code: `print("A")\nprint("B")\nprint("C")`, breakdown: [{ part: `first statement`, meaning: `Executes before the second and third.` }, { part: `second statement`, meaning: `Executes after A and before C.` }, { part: `third statement`, meaning: `Executes after B.` }], whatPythonDoes: `Python executes the three print statements in source order, producing A, B, C.`, tryIt: `Move C to the top. Predict the new output before running it.` },
      { title: `8 · Errors are evidence, not punishment`, body: `A syntax error means Python could not turn your source into a complete instruction. A TypeError means an operation is being attempted with values that do not fit that operation. Errors are useful evidence. Ask what assumption your code violated instead of treating the message as a punishment.`, code: `print("Harbor ready)`, breakdown: [{ part: `opening quote`, meaning: `Starts the string.` }, { part: `missing closing quote`, meaning: `Leaves the string unfinished.` }], whatPythonDoes: `Python reaches the end while still expecting the string to close, so it cannot parse the source as a complete instruction.`, tryIt: `Run it, read the error, repair exactly one thing, and run it again.` },
      { title: `9 · Prediction is part of programming`, body: `A strong programmer does not make every change and immediately press Run. Prediction creates a mental model. When your prediction is wrong, the difference between prediction and result tells you what you misunderstood. Use Predict → Run → Compare → Explain → Change one thing → Run again.`, code: `print("3" + "4")\nprint(3 + 4)`, breakdown: [{ part: `first line`, meaning: `Predict string concatenation.` }, { part: `second line`, meaning: `Predict numeric addition.` }], whatPythonDoes: `Python evaluates each expression according to the types of its values, so the two lines produce different results.`, tryIt: `Write your predicted outputs down before running the program.` },
      { title: `10 · This mental model scales`, body: `Everything later builds on these ideas. A variable gives a value a name. A condition chooses instructions. A loop repeats instructions. A function packages reusable behaviour. A list holds multiple values. A class defines a new kind of object. An API lets programs exchange structured information. The surface features change, but the underlying question stays the same: what instructions should Python execute, what values are involved, and what happens next?`, code: `status = "READY"\nprint(status)`, breakdown: [{ part: `status`, meaning: `A name used to refer to a value.` }, { part: `=`, meaning: `Assignment associates the name with the value on the right.` }, { part: `"READY"`, meaning: `The string value being assigned.` }], whatPythonDoes: `Python evaluates "READY", binds the name status to that value, then retrieves that value when print(status) executes.`, tryIt: `Change the assigned value and predict what the final print will show.` }
    ],
    question: `What is Python actually doing when you run a program?`,
    why: `A computer does not act on an intention. It follows instructions. Before variables, lists, loops, or functions make sense, you need a mental model of how Python reads an instruction, understands its syntax, works with values, executes it, and produces a result.`,
    steps: [
      `Start with a real problem: the Harbor needs to announce that its systems are online.`,
      `Write print("Harbor online"). Treat this as an instruction, not a line to memorize.`,
      `Read each part: print is a built-in function, the parentheses contain the value being passed to it, and the quotation marks tell Python that the value is text.`,
      `Run it and separate source code from output. The source is the instruction you wrote; the output is what Python produced after executing it.`,
      `Change only the text and run again. One change at a time makes the cause and effect visible.`,
      `Compare 42 with "42". They can look similar when printed, but one is a number and the other is text. That difference affects what Python can do with them.`,
      `Put several instructions together and predict their order. Python normally executes statements from top to bottom.`,
      `Break the code deliberately by removing a quotation mark. Read the error as information about what Python could not understand.`,
      `Use the same cycle throughout the lesson: understand the goal, predict, run, observe, explain, change one thing, and test again.`
    ],
    code: `print("Harbor online")`,
    codeBreakdown: [
      { part: `print`, meaning: `A built-in function that displays a value.` },
      { part: `( )`, meaning: `The boundaries of the function call; the value being passed goes inside them.` },
      { part: `"Harbor online"`, meaning: `A string value: text enclosed in quotation marks.` }
    ],
    whatPythonDoes: `Python recognizes print as a function call, evaluates the string value, passes that value to print, and the function writes the characters to the console. The quotation marks are syntax used to identify the text; they are not printed as part of the message.`,
    sourceVsResult: {
      source: `print("Harbor online")`,
      result: `Harbor online`,
      explanation: `Source code is the instruction. Output is the visible result after the instruction executes. Keeping those concepts separate makes debugging much easier.`
    },
    values: {
      title: `Why values matter`,
      examples: [
        { code: `print(42)`, explanation: `42 is an integer value.` },
        { code: `print("42")`, explanation: `"42" is a string containing the characters 4 and 2.` },
        { code: `print(10 + 5)`, explanation: `Python performs numeric addition and produces 15.` },
        { code: `print("10" + "5")`, explanation: `Python joins two strings and produces 105.` }
      ]
    },
    execution: {
      title: `How Python moves through a program`,
      code: `print("A")
print("B")
print("C")`,
      walkthrough: [
        `Python reaches the first statement and executes it.`,
        `The console receives A.`,
        `Python moves to the next statement and executes it.`,
        `The same happens for B and then C.`,
        `The program ends when there are no more statements to execute.`
      ]
    },
    experiment: {
      title: `Predict → Run → Compare`,
      instructions: `Predict all four outputs before running the code. Run it in Harbor Console. Then change exactly one line, predict again, and explain why the changed line produces a different result.`,
      code: `print(10)
print("10")
print(10 + 5)
print("10" + "5")`,
      observation: `The visible characters do not tell you everything about a value. Python's treatment of the values determines what operations mean.`
    },
    breakIt: {
      title: `Break it on purpose`,
      code: `print("Harbor online)`,
      prompt: `Predict what Python will complain about before you run it.`,
      explanation: `The opening quotation mark starts a string, but there is no closing quotation mark. Python reaches the end of the instruction while still looking for the string to end, so the source cannot be parsed as a complete instruction.`
    },
    commonMistakes: [
      { code: `print("Hello)`, problem: `The closing quotation mark is missing.`, fix: `print("Hello")` },
      { code: `print(Hello)`, problem: `Without quotation marks, Python treats Hello as a name rather than text.`, fix: `print("Hello")` },
      { code: `print("Hello"`, problem: `The function call is missing its closing parenthesis.`, fix: `print("Hello")` },
      { code: `print(10 + "5")`, problem: `A number and a string are different value types, so ordinary numeric addition cannot combine them this way.`, fix: `print(10 + 5)` }
    ],
    exercise: {
      title: `Build the Harbor startup message`,
      prompt: `Write three Python statements that display SYSTEM CHECK, DOCK READY, and HARBOR ONLINE in exactly that order. Then explain why separate statements make the program easier to change.`,
      answer: `print("SYSTEM CHECK")
    print("DOCK READY")
    print("HARBOR ONLINE")`,
      explanation: `Each print statement is a separate instruction. Their order is explicit, and one message can be changed or moved without rewriting the others.`
    },
    readCode: {
      title: `Read before you run`,
      code: `print("Dock")
print(7)
print("Dock" + "7")
print(7 + 7)`,
      prompt: `Predict the output of all four lines before running them. Then use Harbor Console to check your reasoning.`,
      answer: `Dock
7
Dock7
14`,
      explanation: `The first two lines display a string and a number. The third joins strings; the fourth adds numbers. The values determine what the operation means.`
    },
    prediction: {
      question: `Before you run it, what appears first?

print("C")
print("A")
print("B")`,
      options: [`C`, `A`, `B`, `Nothing`],
      correct: 0,
      explanation: `Python normally executes statements from top to bottom, so C is displayed first.`
    },
    quiz: {
      question: `Why are quotation marks necessary in print("Harbor online")?`,
      options: [
        `They tell Python that Harbor online is text.`,
        `They tell Python to print the quotation marks themselves.`,
        `They make print execute before other statements.`,
        `They are required around every Python function name.`
      ],
      correct: 0,
      explanation: `Quotation marks define a string literal and distinguish text from Python code.`
    },
    playgrounds: [
      {
        title: '01 · One instruction, one result',
        goal: 'See the simplest relationship between a Python instruction and what appears in the console.',
        code: `print("Launch sequence ready")`,
        predict: 'What exact characters will appear? Will the quotation marks appear too?',
        change: 'Replace the message with your own short status message.',
        notice: 'The quotation marks are part of the source syntax. They tell Python that the characters inside are text; they are not printed.'
      },
      {
        title: '02 · Number or text?',
        goal: 'Make the difference between a numeric value and a string visible.',
        code: `print(42)
print("42")`,
        predict: 'The output looks almost identical. What difference do you think Python sees?',
        change: 'Change 42 to 7, then change "42" to "7".',
        notice: 'Printing can make different types look similar. The type matters when you perform operations on the value.'
      },
      {
        title: '03 · Addition has a type',
        goal: 'Discover why the same-looking symbols can produce different results.',
        code: `print(10 + 5)
print("10" + "5")`,
        predict: 'Will both lines produce 15?',
        change: 'Try "10" + 5 and observe the error. Then explain why Python refuses it.',
        notice: 'The first + performs numeric addition. The second joins two strings. Python uses the types of the values to determine what the operation means.'
      },
      {
        title: '04 · Execution has an order',
        goal: 'Build a reliable mental model of top-to-bottom execution.',
        code: `print("FIRST")
print("SECOND")
print("THIRD")`,
        predict: 'Which word appears first, second, and third?',
        change: 'Move the THIRD line above the FIRST line before running it.',
        notice: 'For ordinary sequential statements, Python reaches and executes them in source order. Rearranging the instructions rearranges the result.'
      },
      {
        title: '05 · Expressions become values',
        goal: 'See that Python can evaluate an expression before passing its result to another operation.',
        code: `print(4 + 3)
print(10 - 6)
print(3 * 4)`,
        predict: 'What value will each expression produce before print displays it?',
        change: 'Replace one expression with 20 / 4.',
        notice: 'Python evaluates the expression first. The resulting value is then given to print.'
      },
      {
        title: '06 · Change exactly one thing',
        goal: 'Practice controlled experimentation instead of changing many things at once.',
        code: `print("DOCK READY")
print(12)
print(12 + 8)`,
        predict: 'Predict all three lines.',
        change: 'Change only 12 to 20 on the second line. Leave the third line untouched.',
        notice: 'A controlled change lets you identify cause and effect. The third line still uses its own expression, so changing the second line does not alter it.'
      },
      {
        title: '07 · Break the syntax',
        goal: 'Experience a syntax error and learn to treat the message as evidence.',
        code: `print("Harbor online)`,
        predict: 'What part of the instruction is unfinished?',
        change: 'Add the missing character and run it again.',
        notice: 'The string begins with a quotation mark but never closes. Python cannot finish parsing the instruction until the syntax is complete.'
      },
      {
        title: '08 · What is source and what is output?',
        goal: 'Stop confusing the instruction you write with the result Python produces.',
        code: `print("Python")
print(2026)`,
        predict: 'Which lines are source code, and what will the output contain?',
        change: 'Change 2026 to another number.',
        notice: 'Your source code is the set of instructions. The output is the visible result produced after those instructions execute.'
      },
      {
        title: '09 · Predict before pressing Run',
        goal: 'Turn prediction into a deliberate programming habit.',
        code: `print("A" + "B")
print(3 + 4)
print("3" + "4")`,
        predict: 'Write the three outputs down before running anything.',
        change: 'Change one line so that a number becomes text, or text becomes a number.',
        notice: 'Prediction forces you to reason about values and operations before Python confirms your answer.'
      },
      {
        title: '10 · Write your own tiny program',
        goal: 'Combine direct instructions, values, and execution order without copying a finished answer.',
        code: `print("SYSTEM CHECK")
print(3)
print("SYSTEM READY")`,
        predict: 'What will the console show, and in what order?',
        change: 'Replace the three lines with three messages or values that describe a process of your choice.',
        notice: 'You are now designing instructions rather than merely reading them. The important skill is being able to explain why each line exists.'
      }
    ,
    { title: "11 · Strings can be assembled", code: "name = \"Nova\"\nprint(\"Welcome, \" + name)", goal: "Change the name and the greeting. Predict the complete output before running." },
    { title: "12 · Arithmetic can be layered", code: "score = 10 + 5 * 2\nprint(score)", goal: "Predict the result before running. Then add parentheses and predict again." },
    { title: "13 · Parentheses change grouping", code: "print((10 + 5) * 2)", goal: "Compare this with print(10 + 5 * 2). Explain which operation Python performs first." },
    { title: "14 · A boolean is a value too", code: "online = True\nprint(online)", goal: "Change True to False and explain how the value, not the print operation, changed." },
    { title: "15 · Comparisons produce values", code: "print(10 > 3)\nprint(10 == 3)", goal: "Predict both boolean results and explain what each comparison asks." },
    { title: "16 · A function call can produce a value", code: "message = \"harbor\".upper()\nprint(message)", goal: "Change the text and predict the new value returned by the method call." },
    { title: "17 · Input begins as text", code: "raw = \"27\"\nprint(raw)\nprint(int(raw) + 3)", goal: "Explain why conversion is needed before numeric addition." },
    { title: "18 · Comments are for humans", code: "# The system is ready\nprint(\"READY\")", goal: "Add a comment explaining why the program is ready. Then change the code without changing the comment." },
    { title: "19 · Whitespace can affect readability", code: "first = 10\nsecond = 20\nprint(first + second)", goal: "Rename the values and format the code so another learner can understand it immediately." },
    { title: "20 · Combine the mental model", code: "name = \"Nova\"\nlevel = 3\nready = level >= 3\nprint(name)\nprint(ready)", goal: "Trace every line, predict the output, and explain where each value came from." }],
    additionalExercises: [
      {
        title: '01 · Three-line status',
        prompt: 'Write three separate print statements that display STARTING, CHECKING, and READY in exactly that order.',
        hint: 'Each message can be its own string passed to print.',
        expected: 'Three output lines in the same order as the instructions.'
      },
      {
        title: '02 · Predict before coding',
        prompt: 'Without running anything, predict the output of print(8 + 2) and print("8" + "2"). Then write the two statements.',
        hint: 'Ask whether each value is a number or text.',
        expected: '10 on the first line and 82 on the second.'
      },
      {
        title: '03 · Repair the sentence',
        prompt: 'Fix this instruction so Python can execute it: print("System ready). Do not change the words.',
        hint: 'A string needs an opening and closing quotation mark.',
        expected: 'print("System ready")'
      },
      {
        title: '04 · Explain the parentheses',
        prompt: 'Write print("Hello") and explain, in your own words, what the parentheses are doing in this function call.',
        hint: 'Think about the value being passed into print.',
        expected: 'The parentheses contain the argument/value passed to the print function.'
      },
      {
        title: '05 · Number experiment',
        prompt: 'Write one statement that displays the result of 25 - 7. Then change only the numbers and predict the new result before running it.',
        hint: 'Keep the operator the same while changing the values.',
        expected: 'The first result is 18; the second depends on the chosen replacement values.'
      },
      {
        title: '06 · Text experiment',
        prompt: 'Create two strings and join them with + so the console displays a single word.',
        hint: 'For example, split a word into two pieces and join the pieces.',
        expected: 'Two string values are joined into one string.'
      },
      {
        title: '07 · Put the instructions in order',
        prompt: 'Write three print statements so the output reads ONE, TWO, THREE. Then swap two source lines and explain the change.',
        hint: 'The order of sequential statements is part of the program.',
        expected: 'The original output follows the original source order; swapping lines swaps their execution order.'
      },
      {
        title: '08 · Spot the type trap',
        prompt: 'Why does 10 + 5 work while 10 + "5" does not? Write a short explanation before changing the code.',
        hint: 'Compare the types of the two right-hand values.',
        expected: '10 and 5 are numbers; "5" is text. Ordinary numeric addition cannot combine an integer and a string.'
      },
      {
        title: '09 · Read, predict, run',
        prompt: 'Write a four-line program containing a string, an integer, a numeric expression, and a string expression. Predict every output before running it.',
        hint: 'Use print for each line and keep the four cases visibly different.',
        expected: 'The learner should be able to predict all four results and explain why each is produced.'
      },
      {
        title: '10 · First Contact challenge',
        prompt: 'Create a five-line mini program that announces a process, shows a number, performs a calculation, shows a text combination, and ends with a final message. Explain what Python does on each line.',
        hint: 'Do not search for a finished answer. Design the five instructions yourself.',
        expected: 'A working five-line program plus a line-by-line explanation of the values and execution order.'
      }
    ,
    { title: "11 · Assemble a message", prompt: "Create a name variable and combine it with a greeting so the program prints a personalised message.", hint: "Use a string variable and string concatenation." },
    { title: "12 · Operator prediction", prompt: "Predict the result of 10 + 5 * 2. Then write a second expression that makes addition happen first.", hint: "Parentheses can explicitly control grouping." },
    { title: "13 · Parentheses experiment", prompt: "Write two expressions containing the same numbers but different parentheses. Explain why the results differ.", hint: "Compare the order of evaluation." },
    { title: "14 · Boolean switch", prompt: "Create an online variable with True, print it, then change it to False and print it again. Explain what changed.", hint: "The variable holds a boolean value." },
    { title: "15 · Ask Python a question", prompt: "Write three comparisons whose results are True, False, and True. Print each result.", hint: "Comparisons produce boolean values." },
    { title: "16 · Transform text", prompt: "Take a lowercase string, call a string method on it, store the result, and print both the original and transformed values.", hint: "Keep the original value visible so you can compare it." },
    { title: "17 · Convert before calculating", prompt: "Start with the text \"27\" and produce the numeric result 30 using int(). Explain why the conversion is necessary.", hint: "The original characters are text." },
    { title: "18 · Comment with purpose", prompt: "Write a short program and add two comments that explain why the code exists rather than repeating what the syntax says.", hint: "A useful comment explains intent." },
    { title: "19 · Make the code readable", prompt: "Take a three-line calculation and rename its variables so a beginner can understand what each value represents.", hint: "Good names reduce the amount of explanation code needs." },
    { title: "20 · First Contact mini-system", prompt: "Build a small status report using a name, level, boolean readiness check, and at least two print calls. Predict the output before running.", hint: "Trace every value from its creation to its use." }],
    quizzes: [
      {
        question: 'What is the best description of source code?',
        options: ['The instructions written for Python to execute.', 'Only the text printed in the console.', 'The computer hardware running Python.', 'The error message produced by Python.'],
        correct: 0,
        explanation: 'Source code is the instructions you write. Output is a result produced after those instructions execute.'
      },
      {
        question: 'Why does print("42") treat 42 as text?',
        options: ['Quotation marks define a string literal.', 'print always converts numbers to text before reading them.', 'Parentheses turn every value into text.', 'Python cannot store numbers.'],
        correct: 0,
        explanation: 'Quotation marks tell Python that the characters inside represent a string.'
      },
      {
        question: 'What does 10 + 5 evaluate to?',
        options: ['15', '"105"', '105', 'An error'],
        correct: 0,
        explanation: 'Both operands are integers, so + performs numeric addition and produces 15.'
      },
      {
        question: 'What does "10" + "5" evaluate to?',
        options: ['15', '"105"', '105', 'An error'],
        correct: 1,
        explanation: 'Both operands are strings, so + joins their text and produces the string "105".'
      },
      {
        question: 'In ordinary sequential Python code, which statement normally runs first?',
        options: ['The first statement Python reaches.', 'The longest statement.', 'The statement with the largest number.', 'The last statement in the file.'],
        correct: 0,
        explanation: 'Python normally executes sequential statements from top to bottom.'
      },
      {
        question: 'Why does print(Hello) differ from print("Hello")?',
        options: ['Without quotes, Hello is interpreted as a name rather than a string literal.', 'Quotes make print run faster.', 'Parentheses only work with quoted text.', 'Both statements always mean exactly the same thing.'],
        correct: 0,
        explanation: 'Quotation marks distinguish text from identifiers such as variable names.'
      },
      {
        question: 'What is the main purpose of predicting output before running code?',
        options: ['To practice reasoning about what the program will do.', 'To make Python execute faster.', 'To avoid learning syntax.', 'To replace testing entirely.'],
        correct: 0,
        explanation: 'Prediction exposes your mental model. Running the code then lets you compare that model with reality.'
      },
      {
        question: 'What is wrong with print("Harbor online)?',
        options: ['The string has no closing quotation mark.', 'print cannot display text.', 'Harbor is a reserved keyword.', 'The word online must be a number.'],
        correct: 0,
        explanation: 'The opening quote begins a string, but the missing closing quote prevents Python from parsing a complete string literal.'
      },
      {
        question: 'Which statement best describes an expression?',
        options: ['Code that Python can evaluate to produce a value.', 'Only a comment.', 'A file name on your computer.', 'A Python error message.'],
        correct: 0,
        explanation: 'Expressions such as 4 + 3 can be evaluated to produce a value.'
      },
      {
        question: 'What is the strongest beginner habit from First Contact?',
        options: ['Predict, run, observe, explain, then change one thing.', 'Copy code without changing it.', 'Memorise every example exactly.', 'Avoid errors by never experimenting.'],
        correct: 0,
        explanation: 'Controlled experimentation builds understanding because you connect an intentional change with Python’s response.'
      }
    ,
    { question: "Which expression produces text by joining two strings?", options: ["\"A\" + \"B\"", "1 + 2", "1 > 2", "True and False"], correct: 0, explanation: "The + operator concatenates strings when both operands are strings." },
    { question: "What is the result of 10 + 5 * 2?", options: ["20", "30", "25", "150"], correct: 0, explanation: "Multiplication is evaluated before addition, so 5 * 2 becomes 10, then 10 + 10 becomes 20." },
    { question: "Which version forces addition before multiplication?", options: ["(10 + 5) * 2", "10 + (5 * 2)", "10 + 5 * 2", "10 * 5 + 2"], correct: 0, explanation: "Parentheses explicitly group 10 + 5 first." },
    { question: "What kind of value does 10 > 3 produce?", options: ["A boolean", "A string", "A list", "A function"], correct: 0, explanation: "A comparison produces True or False, which are boolean values." },
    { question: "What does int(\"27\") do?", options: ["Converts the text 27 into the integer 27", "Converts 27 into text", "Adds 27 to itself", "Prints the number automatically"], correct: 0, explanation: "int converts a numeric string into an integer when the text represents a valid integer." },
    { question: "Why can a comment be useful?", options: ["It can explain intent to people reading the code", "It makes Python execute faster", "It changes a variable's type", "It automatically fixes errors"], correct: 0, explanation: "Comments are ignored by Python's execution but can communicate intent to humans." },
    { question: "What happens when a variable is assigned a new value?", options: ["The name becomes associated with the new value", "The old value is printed automatically", "Python deletes the entire program", "The variable becomes a comment"], correct: 0, explanation: "Assignment updates what value the name refers to in the current program state." },
    { question: "Which is the clearest variable name for a player's score?", options: ["player_score", "x", "thing", "aaa"], correct: 0, explanation: "A descriptive name communicates what the value represents." },
    { question: "Why compare the original and transformed string?", options: ["It helps you see whether the operation created or changed the value you expect", "It makes Python ignore the result", "It prevents methods from running", "It converts every string to a number"], correct: 0, explanation: "Observing both values makes the effect of the transformation concrete." },
    { question: "What is the best way to understand a small new piece of code?", options: ["Predict, run, observe, explain, then change one thing", "Copy it repeatedly without running it", "Memorise every character first", "Change many lines at once"], correct: 0, explanation: "Controlled experimentation connects the code you wrote with Python's actual behaviour." }],
    nextIdea: `You can now give Python direct instructions and reason about values. The next problem is reuse: what if the same value needs a name so you can use or change it later? That is the problem variables solve.`
  },
  2: {
    question: `Why give a value a name instead of using the value everywhere?`,
    why: `A name lets you describe what a value means and change it in one place later.`,
    steps: [`Create a value, assign it to a descriptive name, then use that name twice. Notice that the name is a reference to the value.`],
    code: `crew_size = 4
message = 'Crew ready'
print(crew_size)
print(message)`,
    whatPythonDoes: `Python evaluates the right side first, then associates that value with the name on the left.`,
    exercise: `The Harbor has a crew count that changes every morning. What should you name the value so another reader knows what it means?`,
    answer: `Use a descriptive name such as crew_size.`,
    explanation: `Names make code readable and make changing a value easier.`,
    prediction: {

      question: `Before you run the example, predict: Why give a value a name instead of using the value everywhere?`,

      options: [`Use a descriptive name such as crew_size.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Names make code readable and make changing a value easier.`

    },

    quiz: {
      question: `Why give a value a name instead of using the value everywhere?`,
      options: [`Use a descriptive name such as crew_size.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Names make code readable and make changing a value easier.`
    }
  },
  3: {
    question: `How do Python's writing rules make code clear and executable?`,
    why: `Readable Python follows consistent syntax and layout. Comments explain intent, indentation defines blocks, names identify values, input() reads text, print() displays results, and None represents the absence of a value.`,
    steps: [`Use a comment to explain intent without changing execution.`, `Compare a valid indented block with a block whose indentation is inconsistent.`, `Use descriptive identifiers and avoid Python keywords as names.`, `Read input as text, convert it when numeric work is required, and display a result.`, `Inspect None as a value that represents no result or missing information.`],
    code: `# Check the dock status
crew_name = "Mira"
status = None

if status is None:
    print(f"{crew_name}: status not set")`,
    whatPythonDoes: `Python ignores the comment, binds names to values, evaluates the condition, and executes the indented body because status refers to None.`,
    exercise: { title: `03 · Apply the idea`, prompt: `Write a short, well-indented status report with two descriptive variables, one comment, and a None check.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Readable Python follows consistent syntax and layout. Comments explain intent, indentation defines blocks, names identify values, input() reads text, print() displays results, and None represents the absence of a value.` },
    prediction: { question: `Why does indentation matter in Python?`, options: [`It defines which statements belong to a block.`, `It automatically converts strings to numbers.`, `It makes comments execute.`, `It changes variable names.`], correct: 0, explanation: `Indentation is part of Python syntax and defines block structure.` },
    quiz: { question: `Which value represents the absence of a value?`, options: [`False`, `0`, `None`, `"None"`], correct: 2, explanation: `None is Python's singleton value for no value; it is distinct from False, zero, and the string "None".` },
    examples: [{ title: `Core example`, code: `# Check the dock status
crew_name = "Mira"
status = None

if status is None:
    print(f"{crew_name}: status not set")`, explanation: `Readable Python follows consistent syntax and layout. Comments explain intent, indentation defines blocks, names identify values, input() reads text, print() displays results, and None represents the absence of a value.`, whatPythonDoes: `Python ignores the comment, binds names to values, evaluates the condition, and executes the indented body because status refers to None.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How do Python's writing rules make code clear and executable?`, code: `# Check the dock status
crew_name = "Mira"
status = None

if status is None:
    print(f"{crew_name}: status not set")`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `Python ignores the comment, binds names to values, evaluates the condition, and executes the indented body because status refers to None.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Write a short, well-indented status report with two descriptive variables, one comment, and a None check.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `# Check the dock status
crew_name = "Mira"
status = None

if status is None:
    print(f"{crew_name}: status not set")`, points: 10 }],
    quizzes: [{ question: `Which value represents the absence of a value?`, options: [`False`, `0`, `None`, `"None"`], correct: 2, explanation: `None is Python's singleton value for no value; it is distinct from False, zero, and the string "None".` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  4: {
    question: `Why do operators exist instead of writing every calculation by hand?`,
    why: `Operators let a program calculate, compare, and make logical decisions from changing values.`,
    steps: [`Evaluate an arithmetic expression, then compare its result. Notice that arithmetic gives a value while comparison gives True or False.`],
    code: `capacity = 12
occupied = 7
available = capacity - occupied
print(available)
print(available > 0)`,
    whatPythonDoes: `Python calculates the subtraction first, stores the result, then compares it with zero.`,
    exercise: `The dock has 12 places and 7 are occupied. Which operation answers 'how many places remain?'`,
    answer: `Subtract occupied from capacity.`,
    explanation: `Operators turn relationships between values into results Python can use.`,
    prediction: {

      question: `Before you run the example, predict: Why do operators exist instead of writing every calculation by hand?`,

      options: [`Subtract occupied from capacity.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Operators turn relationships between values into results Python can use.`

    },

    quiz: {
      question: `Why do operators exist instead of writing every calculation by hand?`,
      options: [`Subtract occupied from capacity.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Operators turn relationships between values into results Python can use.`
    }
  },
  5: {
    question: `Why treat text as data rather than just decoration?`,
    why: `Programs constantly receive names, messages, commands, and labels as text that must be inspected or changed.`,
    steps: [`Create one string, inspect one character, take a slice, then transform it. Each operation produces another value.`],
    code: `name = 'Harbor'
print(name[0])
print(name[1:4])
print(name.upper())`,
    whatPythonDoes: `Python stores the string as an ordered sequence of characters, so positions and slices can select pieces.`,
    exercise: `A command arrives as 'dock-open'. How would you create an uppercase version without changing the original text?`,
    answer: `Use command.upper().`,
    explanation: `String methods create transformed text while the original string remains unchanged.`,
    prediction: {

      question: `Before you run the example, predict: Why treat text as data rather than just decoration?`,

      options: [`Use command.upper().`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `String methods create transformed text while the original string remains unchanged.`

    },

    quiz: {
      question: `Why treat text as data rather than just decoration?`,
      options: [`Use command.upper().`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `String methods create transformed text while the original string remains unchanged.`
    }
  },
  6: {
    question: `Why put many related values into one list?`,
    why: `A list gives one name to a changing collection instead of forcing you to invent a variable for every item.`,
    steps: [`Create an empty list, add two values, inspect the first value, then add another. Notice that the collection grows.`],
    code: `tasks = []
tasks.append('inspect')
tasks.append('launch')
print(tasks[0])
tasks.append('report')
print(tasks)`,
    whatPythonDoes: `The list object stays the same collection while its contents change.`,
    exercise: `A harbor receives an unknown number of tasks. Why is a list a better fit than task1, task2, task3 variables?`,
    answer: `Because the collection can grow and be processed as one object.`,
    explanation: `Lists are useful when the number or contents of items can change.`,
    prediction: {

      question: `Before you run the example, predict: Why put many related values into one list?`,

      options: [`Because the collection can grow and be processed as one object.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Lists are useful when the number or contents of items can change.`

    },

    quiz: {
      question: `Why put many related values into one list?`,
      options: [`Because the collection can grow and be processed as one object.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Lists are useful when the number or contents of items can change.`
    }
  },
  7: {
    question: `When should related values be kept in a tuple?`,
    why: `A tuple groups values into a fixed, ordered record. It is useful when the positions have a stable meaning and the collection should not be structurally changed after creation, such as a coordinate, RGB colour, or database row.`,
    steps: [`Create a tuple with comma-separated values, usually inside parentheses.`, `Read values using zero-based positive indexes and negative indexes.`, `Use len() and in to inspect the tuple without changing it.`, `Unpack a tuple into the same number of names as values.`, `Recognise packing: commas create the tuple, even when parentheses are omitted.`, `Use a trailing comma for a one-item tuple.`, `Understand immutability: tuple item positions cannot be reassigned, appended to, or removed.`, `Remember that a tuple can contain a mutable object such as a list; the tuple still cannot replace its references.`, `Use count() and index() to inspect repeated values and locate a value.`, `Choose a tuple for fixed records and a list when the collection itself needs to change.`],
    code: `point = (18, 42)
x, y = point
print(x)
print(y)
print(("North",))`,
    whatPythonDoes: `Python creates an ordered tuple, unpacks its two values into x and y, and displays them. The final expression is a one-element tuple because it includes a trailing comma.`,
    exercise: `Create a tuple containing a vessel name, its berth number, and its active status. Unpack the values into three descriptive names and print each one.`,
    answer: `A tuple such as ("Aurora", 4, True), unpacked with name, berth, active = vessel_record.`,
    explanation: `Tuples are ordered and immutable at the item-position level. Unpacking gives each position a meaningful name, while a trailing comma distinguishes a one-item tuple from a value in parentheses.`,
    prediction: {
      question: `Before you run the example, predict: What values will x and y receive after point is unpacked?`,
      options: [`x receives 18 and y receives 42`, `x receives the whole tuple and y receives None`, `Both names receive 18`, `Python reverses the values`],
      correct: 0,
      explanation: `Unpacking assigns the first tuple element to x and the second element to y, following their order.`
    },
    quiz: {
      question: `What makes ("North",) a one-element tuple?`,
      options: [`The trailing comma`, `The quotation marks`, `The capital letter`, `The parentheses alone`],
      correct: 0,
      explanation: `The comma makes it a tuple. Parentheses alone can simply group another value.`
    }
  },
  8: {
    question: `Why remove duplicates instead of merely checking them later?`,
    why: `A set represents membership directly when repeated copies of the same value carry no extra meaning.`,
    steps: [`Build a set from repeated values, test membership, and combine two sets. Notice that duplicates disappear automatically.`],
    code: `zones = {'north', 'south', 'north'}
print(zones)
print('south' in zones)`,
    whatPythonDoes: `A set keeps distinct members, so adding an existing member does not create another copy.`,
    exercise: `Two scanners report overlapping zone names. What structure naturally keeps only the unique zones?`,
    answer: `A set.`,
    explanation: `Sets model uniqueness and membership clearly.`,
    prediction: {

      question: `Before you run the example, predict: Why remove duplicates instead of merely checking them later?`,

      options: [`A set.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Sets model uniqueness and membership clearly.`

    },

    quiz: {
      question: `Why remove duplicates instead of merely checking them later?`,
      options: [`A set.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Sets model uniqueness and membership clearly.`
    }
  },
  9: {
    question: `Why use keys instead of remembering positions?`,
    why: `Structured information is easier to understand when each value has a meaningful label.`,
    steps: [`Create a dictionary, retrieve a value by key, change it, then add a new key. Compare this with remembering list indexes.`],
    code: `vessel = {'name': 'Aurora', 'status': 'ready'}
print(vessel['status'])
vessel['status'] = 'moving'
print(vessel)`,
    whatPythonDoes: `Python uses the key to locate the associated value; the meaning comes from the key name.`,
    exercise: `If a record has name, status, and destination, why is vessel['status'] clearer than vessel[1]?`,
    answer: `The key describes exactly what the value represents.`,
    explanation: `Dictionaries connect data to meaning through keys.`,
    prediction: {

      question: `Before you run the example, predict: Why use keys instead of remembering positions?`,

      options: [`The key describes exactly what the value represents.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Dictionaries connect data to meaning through keys.`

    },

    quiz: {
      question: `Why use keys instead of remembering positions?`,
      options: [`The key describes exactly what the value represents.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Dictionaries connect data to meaning through keys.`
    }
  },
  10: {
    question: `Why make a decision in code?`,
    why: `Real programs react to conditions: a door can be open, a score can pass, or a sensor can report a warning.`,
    steps: [`Create a condition, observe True or False, then place the action under if. Add else to handle the other possibility.`],
    code: `temperature = 31
if temperature > 30:
    print('Cooling needed')
else:
    print('Temperature normal')`,
    whatPythonDoes: `Python evaluates the condition first and executes only the matching branch.`,
    exercise: `A sensor reports 31 degrees. Which part of the program should decide whether cooling is needed?`,
    answer: `The if condition.`,
    explanation: `Conditionals turn changing information into controlled choices.`,
    prediction: {

      question: `Before you run the example, predict: Why make a decision in code?`,

      options: [`The if condition.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Conditionals turn changing information into controlled choices.`

    },

    quiz: {
      question: `Why make a decision in code?`,
      options: [`The if condition.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Conditionals turn changing information into controlled choices.`
    }
  },
  11: {
    question: `Why repeat code with a loop instead of copying it?`,
    why: `Repetition is common, but copied code becomes difficult to change and easy to get out of sync.`,
    steps: [`Give Python a collection, let for visit each item, and watch the same block run once per item.`],
    code: `for dock in ['A','B','C']:
    print('Checking', dock)`,
    whatPythonDoes: `Python takes one item at a time from the iterable and runs the indented block for that item.`,
    exercise: `Three docks need the same inspection. What changes between iterations?`,
    answer: `Only the current dock value changes.`,
    explanation: `A loop separates the repeated action from the changing item.`,
    prediction: {

      question: `Before you run the example, predict: Why repeat code with a loop instead of copying it?`,

      options: [`Only the current dock value changes.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `A loop separates the repeated action from the changing item.`

    },

    quiz: {
      question: `Why repeat code with a loop instead of copying it?`,
      options: [`Only the current dock value changes.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `A loop separates the repeated action from the changing item.`
    }
  },
  12: {
    question: `Why turn code into a function?`,
    why: `A function gives a useful action a name so the same idea can be called without rewriting its steps.`,
    steps: [`Define a function, give it an input, return a result, then call it with two different values.`],
    code: `def remaining(capacity, used):
    return capacity - used

print(remaining(12, 7))
print(remaining(20, 11))`,
    whatPythonDoes: `Python stores the function definition, then creates a fresh set of local values each time it is called.`,
    exercise: `If the same calculation appears in five places, what should you change first: every expression or the design?`,
    answer: `Create one function and reuse it.`,
    explanation: `Functions package a repeatable idea behind a meaningful name.`,
    prediction: {

      question: `Before you run the example, predict: Why turn code into a function?`,

      options: [`Create one function and reuse it.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Functions package a repeatable idea behind a meaningful name.`

    },

    quiz: {
      question: `Why turn code into a function?`,
      options: [`Create one function and reuse it.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Functions package a repeatable idea behind a meaningful name.`
    }
  },
  13: {
    question: `How can advanced function features make reusable code more flexible?`,
    why: `Functions can accept a variable number of positional and keyword arguments, unpack collections, call themselves recursively, and preserve surrounding state through closures. These tools are powerful when their contracts remain clear.`,
    steps: [`Use *args to collect extra positional arguments.`, `Use **kwargs to collect extra keyword arguments.`, `Unpack a sequence or mapping when calling a function.`, `Trace a recursive function through its base case and recursive step.`, `Use a closure to retain a value from an enclosing scope.`],
    code: `def describe(*args, **kwargs):
    print(args)
    print(kwargs)

describe("Aurora", ready=True, crew=4)`,
    whatPythonDoes: `Python collects extra positional arguments into a tuple and extra keyword arguments into a dictionary before the function body runs.`,
    exercise: { title: `13 · Apply the idea`, prompt: `Create a function that accepts a vessel name and any number of status flags, then prints both collections.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Functions can accept a variable number of positional and keyword arguments, unpack collections, call themselves recursively, and preserve surrounding state through closures. These tools are powerful when their contracts remain clear.` },
    prediction: { question: `What does *args collect?`, options: [`Extra positional arguments in a tuple`, `Extra keyword arguments in a dictionary`, `The function's return value`, `A global variable`], correct: 0, explanation: `*args gathers additional positional arguments into a tuple.` },
    quiz: { question: `What must a recursive function have to stop calling itself indefinitely?`, options: [`A base case`, `A global variable`, `A class`, `A decorator`], correct: 0, explanation: `A base case handles the stopping condition for recursion.` },
    examples: [{ title: `Core example`, code: `def describe(*args, **kwargs):
    print(args)
    print(kwargs)

describe("Aurora", ready=True, crew=4)`, explanation: `Functions can accept a variable number of positional and keyword arguments, unpack collections, call themselves recursively, and preserve surrounding state through closures. These tools are powerful when their contracts remain clear.`, whatPythonDoes: `Python collects extra positional arguments into a tuple and extra keyword arguments into a dictionary before the function body runs.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can advanced function features make reusable code more flexible?`, code: `def describe(*args, **kwargs):
    print(args)
    print(kwargs)

describe("Aurora", ready=True, crew=4)`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `Python collects extra positional arguments into a tuple and extra keyword arguments into a dictionary before the function body runs.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Create a function that accepts a vessel name and any number of status flags, then prints both collections.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `def describe(*args, **kwargs):
    print(args)
    print(kwargs)

describe("Aurora", ready=True, crew=4)`, points: 10 }],
    quizzes: [{ question: `What must a recursive function have to stop calling itself indefinitely?`, options: [`A base case`, `A global variable`, `A class`, `A decorator`], correct: 0, explanation: `A base case handles the stopping condition for recursion.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  14: {
    question: `Why pass a function to another function?`,
    why: `Sometimes the operation should be chosen separately from the data it operates on.`,
    steps: [`Define a function that accepts another function, then pass a small transformation into it.`],
    code: `def apply_twice(fn, value):
    return fn(fn(value))

print(apply_twice(lambda x: x + 1, 5))`,
    whatPythonDoes: `The outer function receives behavior as a value and calls it when needed.`,
    exercise: `If the data stays the same but the transformation changes, what should become a parameter?`,
    answer: `The function that performs the transformation.`,
    explanation: `Higher-order functions separate what to process from how to process it.`,
    prediction: {

      question: `Before you run the example, predict: Why pass a function to another function?`,

      options: [`The function that performs the transformation.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Higher-order functions separate what to process from how to process it.`

    },

    quiz: {
      question: `Why pass a function to another function?`,
      options: [`The function that performs the transformation.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Higher-order functions separate what to process from how to process it.`
    }
  },
  15: {
    question: `Why split a program into modules?`,
    why: `As a project grows, one file becomes difficult to navigate. Modules give related code a home.`,
    steps: [`Put related behavior in a module, import it, then call it. The important idea is ownership: each file has a responsibility.`],
    code: `# harbor_tools.py
# def greet(): ...

# main.py
from harbor_tools import greet
greet()`,
    whatPythonDoes: `Importing makes names from another module available to the current module.`,
    exercise: `A project has database helpers, formatting helpers, and API helpers. Why keep them in separate modules?`,
    answer: `Each module can own one related area of behavior.`,
    explanation: `Modules make larger programs easier to understand and reuse.`,
    prediction: {

      question: `Before you run the example, predict: Why split a program into modules?`,

      options: [`Each module can own one related area of behavior.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Modules make larger programs easier to understand and reuse.`

    },

    quiz: {
      question: `Why split a program into modules?`,
      options: [`Each module can own one related area of behavior.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Modules make larger programs easier to understand and reuse.`
    }
  },
  16: {
    question: `Why isolate a project's dependencies?`,
    why: `Two projects may need different versions of the same package. Isolation prevents one project from disturbing another.`,
    steps: [`Create an environment, install the project's dependencies there, and run the project inside that environment.`],
    code: `# shell concept
# python -m venv .venv
# activate the environment`,
    whatPythonDoes: `The environment changes which Python packages the project can see without changing every project on the machine.`,
    exercise: `Project A needs one package version and Project B needs another. What boundary prevents conflict?`,
    answer: `Separate virtual environments.`,
    explanation: `Isolation makes dependencies predictable.`,
    prediction: {

      question: `Before you run the example, predict: Why isolate a project's dependencies?`,

      options: [`Separate virtual environments.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Isolation makes dependencies predictable.`

    },

    quiz: {
      question: `Why isolate a project's dependencies?`,
      options: [`Separate virtual environments.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Isolation makes dependencies predictable.`
    }
  },
  17: {
    question: `Why read an error message instead of fearing it?`,
    why: `An error tells you where Python's mental model of the program stopped matching what your code asked it to do.`,
    steps: [`Read the exception type, then the final line of the traceback, then inspect the values involved.`],
    code: `value = 42
print(type(value).__name__)`,
    whatPythonDoes: `The exception class often tells you the category of failure; the traceback points toward where it surfaced.`,
    exercise: `A traceback mentions TypeError on a specific line. What should you inspect before changing random code?`,
    answer: `The values and operation on that line.`,
    explanation: `Debugging starts with evidence, not guesses.`,
    prediction: {

      question: `Before you run the example, predict: Why read an error message instead of fearing it?`,

      options: [`The values and operation on that line.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Debugging starts with evidence, not guesses.`

    },

    quiz: {
      question: `Why read an error message instead of fearing it?`,
      options: [`The values and operation on that line.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Debugging starts with evidence, not guesses.`
    }
  },
  18: {
    question: `Why handle failure explicitly?`,
    why: `Programs interact with input, files, networks, and users; failure is normal, not exceptional in the everyday sense.`,
    steps: [`Put risky code in try, handle the known failure in except, and keep the program alive when recovery is possible.`],
    code: `try:
    value = int('dock')
except ValueError:
    value = 0
print(value)`,
    whatPythonDoes: `Python jumps to the matching except block when the conversion raises ValueError.`,
    exercise: `A user types a word where a number is expected. Should the entire program crash?`,
    answer: `Not necessarily; handle the invalid input and explain or recover.`,
    explanation: `Exception handling turns expected failure into controlled behavior.`,
    prediction: {

      question: `Before you run the example, predict: Why handle failure explicitly?`,

      options: [`Not necessarily; handle the invalid input and explain or recover.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Exception handling turns expected failure into controlled behavior.`

    },

    quiz: {
      question: `Why handle failure explicitly?`,
      options: [`Not necessarily; handle the invalid input and explain or recover.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Exception handling turns expected failure into controlled behavior.`
    }
  },
  19: {
    question: `Why persist data in files?`,
    why: `A variable disappears when the process ends; a file lets information survive beyond one run.`,
    steps: [`Open a file with a context manager, write text, close it automatically, then read it back.`],
    code: `with open('harbor_note.txt', 'w') as f:
    f.write('Dock ready')

with open('harbor_note.txt') as f:
    print(f.read())`,
    whatPythonDoes: `The with block manages the file resource so it is closed when the block finishes.`,
    exercise: `If a program records today's inspection and must show it tomorrow, where should the information live?`,
    answer: `Persistent storage such as a file or database.`,
    explanation: `Files let programs exchange and preserve information.`,
    prediction: {

      question: `Before you run the example, predict: Why persist data in files?`,

      options: [`Persistent storage such as a file or database.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Files let programs exchange and preserve information.`

    },

    quiz: {
      question: `Why persist data in files?`,
      options: [`Persistent storage such as a file or database.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Files let programs exchange and preserve information.`
    }
  },
  20: {
    question: `How can Python exchange structured data reliably?`,
    why: `JSON provides a common text format for structured values. Python's json module converts between Python objects and JSON text, while date and time objects represent calendar values that should be serialised deliberately.`,
    steps: [`Build a nested dictionary and list that represent a record.`, `Use json.dumps to convert Python data into JSON text.`, `Use json.loads to parse JSON text back into Python values.`, `Handle invalid JSON with JSONDecodeError.`, `Represent dates with date or datetime objects and choose an explicit serialisation format.`],
    code: `import json
from datetime import date

record = {"dock": "North", "open": True, "crew": ["Mira", "Dev"]}
text = json.dumps(record)
restored = json.loads(text)
print(restored["dock"])
print(date(2026, 11, 21).isoformat())`,
    whatPythonDoes: `json.dumps serialises supported Python values into JSON text. json.loads parses that text into Python dictionaries, lists, strings, numbers, booleans, and None. The date is formatted explicitly as ISO text.`,
    exercise: { title: `20 · Apply the idea`, prompt: `Serialise a nested Python dictionary to JSON, parse it back, and format one date as an ISO string.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `JSON provides a common text format for structured values. Python's json module converts between Python objects and JSON text, while date and time objects represent calendar values that should be serialised deliberately.` },
    prediction: { question: `Which function converts a Python object into JSON text?`, options: [`json.dumps`, `json.loads`, `date.isoformat only`, `print`], correct: 0, explanation: `json.dumps serialises a Python object into JSON-formatted text.` },
    quiz: { question: `What does json.loads return for a JSON object?`, options: [`A Python dictionary`, `A Python class`, `A database connection`, `A date object automatically`], correct: 0, explanation: `A JSON object is parsed into a Python dictionary.` },
    examples: [{ title: `Core example`, code: `import json
from datetime import date

record = {"dock": "North", "open": True, "crew": ["Mira", "Dev"]}
text = json.dumps(record)
restored = json.loads(text)
print(restored["dock"])
print(date(2026, 11, 21).isoformat())`, explanation: `JSON provides a common text format for structured values. Python's json module converts between Python objects and JSON text, while date and time objects represent calendar values that should be serialised deliberately.`, whatPythonDoes: `json.dumps serialises supported Python values into JSON text. json.loads parses that text into Python dictionaries, lists, strings, numbers, booleans, and None. The date is formatted explicitly as ISO text.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can Python exchange structured data reliably?`, code: `import json
from datetime import date

record = {"dock": "North", "open": True, "crew": ["Mira", "Dev"]}
text = json.dumps(record)
restored = json.loads(text)
print(restored["dock"])
print(date(2026, 11, 21).isoformat())`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `json.dumps serialises supported Python values into JSON text. json.loads parses that text into Python dictionaries, lists, strings, numbers, booleans, and None. The date is formatted explicitly as ISO text.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Serialise a nested Python dictionary to JSON, parse it back, and format one date as an ISO string.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `import json
from datetime import date

record = {"dock": "North", "open": True, "crew": ["Mira", "Dev"]}
text = json.dumps(record)
restored = json.loads(text)
print(restored["dock"])
print(date(2026, 11, 21).isoformat())`, points: 10 }],
    quizzes: [{ question: `What does json.loads return for a JSON object?`, options: [`A Python dictionary`, `A Python class`, `A database connection`, `A date object automatically`], correct: 0, explanation: `A JSON object is parsed into a Python dictionary.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  21: {
    question: `Why turn a group of related behavior into a class?`,
    why: `When data and the actions that belong to that data travel together, an object can represent that concept directly.`,
    steps: [`Define a class, create an instance, store state on it, and call a method that uses that state.`],
    code: `class Vessel:
    def __init__(self, name):
        self.name = name
    def report(self):
        return f'{self.name} ready'

v = Vessel('Aurora')
print(v.report())`,
    whatPythonDoes: `The instance stores its own name; the method uses that instance's state.`,
    exercise: `If every vessel needs a name and a report method, why repeat separate variables and functions?`,
    answer: `A class can define the shared structure and behavior once.`,
    explanation: `Classes model things that have both state and behavior.`,
    prediction: {

      question: `Before you run the example, predict: Why turn a group of related behavior into a class?`,

      options: [`A class can define the shared structure and behavior once.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Classes model things that have both state and behavior.`

    },

    quiz: {
      question: `Why turn a group of related behavior into a class?`,
      options: [`A class can define the shared structure and behavior once.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Classes model things that have both state and behavior.`
    }
  },
  22: {
    question: `How can objects protect their state while exposing useful behaviour?`,
    why: `Good object design makes invalid states harder to create. Properties can control attribute access, class and static methods express different relationships to the class, and composition lets one object use another without forcing inheritance.`,
    steps: [`Start with an object's state and the invariants it must protect.`, `Use a property when reading or updating a value needs validation.`, `Use a class method when an alternative constructor or class-level operation is appropriate.`, `Use a static method for a related utility that needs neither instance nor class state.`, `Prefer composition when an object can delegate work to another object.`],
    code: `class Vessel:
    def __init__(self, capacity):
        self._capacity = capacity

    @property
    def capacity(self):
        return self._capacity

    @capacity.setter
    def capacity(self, value):
        if value < 0:
            raise ValueError("capacity cannot be negative")
        self._capacity = value

vessel = Vessel(12)
vessel.capacity = 18
print(vessel.capacity)`,
    whatPythonDoes: `The property setter validates the new value before changing the internal attribute. The public interface stays simple while the object protects its invariant.`,
    exercise: { title: `22 · Apply the idea`, prompt: `Add a property to a class that rejects an invalid value and demonstrate both a valid and invalid assignment.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Good object design makes invalid states harder to create. Properties can control attribute access, class and static methods express different relationships to the class, and composition lets one object use another without forcing inheritance.` },
    prediction: { question: `What is a useful purpose of a property setter?`, options: [`Validate or control attribute updates`, `Create a new Python module`, `Run a loop automatically`, `Convert every attribute to a string`], correct: 0, explanation: `A setter can validate a proposed value before updating object state.` },
    quiz: { question: `When is composition often preferable to inheritance?`, options: [`When an object should delegate work to a separate collaborator`, `Whenever a class has an attribute`, `Only when there are no methods`, `When all objects must share one parent`], correct: 0, explanation: `Composition models a has-a relationship and keeps responsibilities separate.` },
    examples: [{ title: `Core example`, code: `class Vessel:
    def __init__(self, capacity):
        self._capacity = capacity

    @property
    def capacity(self):
        return self._capacity

    @capacity.setter
    def capacity(self, value):
        if value < 0:
            raise ValueError("capacity cannot be negative")
        self._capacity = value

vessel = Vessel(12)
vessel.capacity = 18
print(vessel.capacity)`, explanation: `Good object design makes invalid states harder to create. Properties can control attribute access, class and static methods express different relationships to the class, and composition lets one object use another without forcing inheritance.`, whatPythonDoes: `The property setter validates the new value before changing the internal attribute. The public interface stays simple while the object protects its invariant.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can objects protect their state while exposing useful behaviour?`, code: `class Vessel:
    def __init__(self, capacity):
        self._capacity = capacity

    @property
    def capacity(self):
        return self._capacity

    @capacity.setter
    def capacity(self, value):
        if value < 0:
            raise ValueError("capacity cannot be negative")
        self._capacity = value

vessel = Vessel(12)
vessel.capacity = 18
print(vessel.capacity)`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The property setter validates the new value before changing the internal attribute. The public interface stays simple while the object protects its invariant.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Add a property to a class that rejects an invalid value and demonstrate both a valid and invalid assignment.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `class Vessel:
    def __init__(self, capacity):
        self._capacity = capacity

    @property
    def capacity(self):
        return self._capacity

    @capacity.setter
    def capacity(self, value):
        if value < 0:
            raise ValueError("capacity cannot be negative")
        self._capacity = value

vessel = Vessel(12)
vessel.capacity = 18
print(vessel.capacity)`, points: 10 }],
    quizzes: [{ question: `When is composition often preferable to inheritance?`, options: [`When an object should delegate work to a separate collaborator`, `Whenever a class has an attribute`, `Only when there are no methods`, `When all objects must share one parent`], correct: 0, explanation: `Composition models a has-a relationship and keeps responsibilities separate.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  23: {
    question: `How do objects share behaviour without duplicating every implementation?`,
    why: `Inheritance can express a genuine is-a relationship, while polymorphism lets different objects respond to the same operation. Abstract interfaces describe required behaviour. Composition is often simpler when the relationship is not truly an is-a relationship.`,
    steps: [`Define a base class with behaviour shared by related types.`, `Override a method when a subtype needs specialised behaviour.`, `Call the same method on different objects to observe polymorphism.`, `Use an abstract base class when a contract should be explicit.`, `Compare inheritance with composition before choosing the relationship.`],
    code: `class Notification:
    def send(self, message):
        raise NotImplementedError

class EmailNotification(Notification):
    def send(self, message):
        return f"Email: {message}"

class ConsoleNotification(Notification):
    def send(self, message):
        return f"Console: {message}"

for channel in [EmailNotification(), ConsoleNotification()]:
    print(channel.send("Dock ready"))`,
    whatPythonDoes: `Each object provides the same send interface with its own implementation. The loop does not need to know the concrete class to call the behaviour.`,
    exercise: { title: `23 · Apply the idea`, prompt: `Create two related classes that implement the same method, then call that method through a shared interface.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Inheritance can express a genuine is-a relationship, while polymorphism lets different objects respond to the same operation. Abstract interfaces describe required behaviour. Composition is often simpler when the relationship is not truly an is-a relationship.` },
    prediction: { question: `What is polymorphism in this example?`, options: [`Different objects respond to the same method call`, `A class has no methods`, `A variable changes its name`, `A loop runs only once`], correct: 0, explanation: `Polymorphism lets code use a shared interface with different concrete implementations.` },
    quiz: { question: `Which relationship is best represented by composition?`, options: [`A report has a formatter`, `A square is a rectangle by definition`, `A dog is an animal`, `A manager is an employee subtype`], correct: 0, explanation: `A report having a formatter is a has-a relationship, naturally represented by composition.` },
    examples: [{ title: `Core example`, code: `class Notification:
    def send(self, message):
        raise NotImplementedError

class EmailNotification(Notification):
    def send(self, message):
        return f"Email: {message}"

class ConsoleNotification(Notification):
    def send(self, message):
        return f"Console: {message}"

for channel in [EmailNotification(), ConsoleNotification()]:
    print(channel.send("Dock ready"))`, explanation: `Inheritance can express a genuine is-a relationship, while polymorphism lets different objects respond to the same operation. Abstract interfaces describe required behaviour. Composition is often simpler when the relationship is not truly an is-a relationship.`, whatPythonDoes: `Each object provides the same send interface with its own implementation. The loop does not need to know the concrete class to call the behaviour.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How do objects share behaviour without duplicating every implementation?`, code: `class Notification:
    def send(self, message):
        raise NotImplementedError

class EmailNotification(Notification):
    def send(self, message):
        return f"Email: {message}"

class ConsoleNotification(Notification):
    def send(self, message):
        return f"Console: {message}"

for channel in [EmailNotification(), ConsoleNotification()]:
    print(channel.send("Dock ready"))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `Each object provides the same send interface with its own implementation. The loop does not need to know the concrete class to call the behaviour.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Create two related classes that implement the same method, then call that method through a shared interface.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `class Notification:
    def send(self, message):
        raise NotImplementedError

class EmailNotification(Notification):
    def send(self, message):
        return f"Email: {message}"

class ConsoleNotification(Notification):
    def send(self, message):
        return f"Console: {message}"

for channel in [EmailNotification(), ConsoleNotification()]:
    print(channel.send("Dock ready"))`, points: 10 }],
    quizzes: [{ question: `Which relationship is best represented by composition?`, options: [`A report has a formatter`, `A square is a rectangle by definition`, `A dog is an animal`, `A manager is an employee subtype`], correct: 0, explanation: `A report having a formatter is a has-a relationship, naturally represented by composition.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  24: {
    question: `How does Python let custom objects work with familiar syntax?`,
    why: `Python uses protocols: an object can participate in iteration, length checks, indexing, and other operations by implementing the corresponding special methods. Iterables produce iterators, and iterators provide values one at a time.`,
    steps: [`Recognise that special methods such as __len__ and __iter__ support language operations.`, `Implement __iter__ and __next__ for an iterator.`, `Use iter() and next() to observe the iterator protocol.`, `Distinguish an iterable from an iterator.`, `Prefer the simplest protocol implementation that matches the intended behaviour.`],
    code: `class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

print(list(Countdown(3)))`,
    whatPythonDoes: `list() requests an iterator, repeatedly calls next(), and stops when StopIteration is raised. The custom object therefore works with normal iteration syntax.`,
    exercise: { title: `24 · Apply the idea`, prompt: `Implement an iterable or iterator that yields a small sequence and stops cleanly.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Python uses protocols: an object can participate in iteration, length checks, indexing, and other operations by implementing the corresponding special methods. Iterables produce iterators, and iterators provide values one at a time.` },
    prediction: { question: `What signals that an iterator has no more values?`, options: [`StopIteration`, `ValueError`, `NoneType`, `continue`], correct: 0, explanation: `StopIteration is the protocol signal that iteration is complete.` },
    quiz: { question: `Which special method supports len(object)?`, options: [`__len__`, `__next__`, `__call__`, `__name__`], correct: 0, explanation: `Python calls __len__ to obtain an object's length.` },
    examples: [{ title: `Core example`, code: `class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

print(list(Countdown(3)))`, explanation: `Python uses protocols: an object can participate in iteration, length checks, indexing, and other operations by implementing the corresponding special methods. Iterables produce iterators, and iterators provide values one at a time.`, whatPythonDoes: `list() requests an iterator, repeatedly calls next(), and stops when StopIteration is raised. The custom object therefore works with normal iteration syntax.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How does Python let custom objects work with familiar syntax?`, code: `class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

print(list(Countdown(3)))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `list() requests an iterator, repeatedly calls next(), and stops when StopIteration is raised. The custom object therefore works with normal iteration syntax.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Implement an iterable or iterator that yields a small sequence and stops cleanly.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

print(list(Countdown(3)))`, points: 10 }],
    quizzes: [{ question: `Which special method supports len(object)?`, options: [`__len__`, `__next__`, `__call__`, `__name__`], correct: 0, explanation: `Python calls __len__ to obtain an object's length.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  25: {
    question: `Why generate values lazily instead of building every result at once?`,
    why: `A generator produces values on demand. This can reduce memory use and allows a pipeline to process large or unbounded streams incrementally. The trade-off is that a generator is usually consumed as it is iterated.`,
    steps: [`Replace a list-producing function with yield.`, `Observe that calling the generator function returns a generator object.`, `Consume values with next() or a for loop.`, `Use a generator expression for a compact lazy transformation.`, `Remember that an exhausted generator does not automatically restart.`],
    code: `def read_loads(values):
    for value in values:
        if value > 10:
            yield value

loads = read_loads([4, 12, 8, 18])
print(list(loads))`,
    whatPythonDoes: `Calling read_loads creates a generator. Each iteration resumes the function until it yields a qualifying value or reaches the end.`,
    exercise: { title: `25 · Apply the idea`, prompt: `Write a generator that yields only values meeting a condition, then compare it with a list comprehension.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `A generator produces values on demand. This can reduce memory use and allows a pipeline to process large or unbounded streams incrementally. The trade-off is that a generator is usually consumed as it is iterated.` },
    prediction: { question: `When does a generator produce its next value?`, options: [`When it is advanced by iteration`, `Immediately when its definition is read`, `Only when converted to a string`, `When the module is imported`], correct: 0, explanation: `Generators suspend at yield and resume when the iterator is advanced.` },
    quiz: { question: `What is a common advantage of lazy generation?`, options: [`It can avoid storing all results at once`, `It makes every algorithm constant time`, `It automatically parallelises work`, `It makes values reusable forever`], correct: 0, explanation: `Lazy generation can reduce peak memory by producing values as needed.` },
    examples: [{ title: `Core example`, code: `def read_loads(values):
    for value in values:
        if value > 10:
            yield value

loads = read_loads([4, 12, 8, 18])
print(list(loads))`, explanation: `A generator produces values on demand. This can reduce memory use and allows a pipeline to process large or unbounded streams incrementally. The trade-off is that a generator is usually consumed as it is iterated.`, whatPythonDoes: `Calling read_loads creates a generator. Each iteration resumes the function until it yields a qualifying value or reaches the end.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `Why generate values lazily instead of building every result at once?`, code: `def read_loads(values):
    for value in values:
        if value > 10:
            yield value

loads = read_loads([4, 12, 8, 18])
print(list(loads))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `Calling read_loads creates a generator. Each iteration resumes the function until it yields a qualifying value or reaches the end.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Write a generator that yields only values meeting a condition, then compare it with a list comprehension.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `def read_loads(values):
    for value in values:
        if value > 10:
            yield value

loads = read_loads([4, 12, 8, 18])
print(list(loads))`, points: 10 }],
    quizzes: [{ question: `What is a common advantage of lazy generation?`, options: [`It can avoid storing all results at once`, `It makes every algorithm constant time`, `It automatically parallelises work`, `It makes values reusable forever`], correct: 0, explanation: `Lazy generation can reduce peak memory by producing values as needed.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  26: {
    question: `How can a program guarantee that resources are cleaned up?`,
    why: `Files, locks, and connections have lifecycles. A context manager groups setup and cleanup so cleanup runs when control leaves the with block, including when an exception occurs.`,
    steps: [`Identify the resource and the cleanup it requires.`, `Use with for built-in resources such as files.`, `Understand __enter__ and __exit__ as the context manager protocol.`, `Keep the resource's lifetime as short as practical.`, `Avoid manual cleanup paths that can be skipped by exceptions.`],
    code: `with open("harbor-log.txt", "w", encoding="utf-8") as file:
    file.write("Dock ready")

print("The file block has finished")`,
    whatPythonDoes: `The file is opened before the block and closed when the block exits. The context manager handles cleanup even if the block exits because of an exception.`,
    exercise: { title: `26 · Apply the idea`, prompt: `Use a with block to work with a file, then explain when the file is closed.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Files, locks, and connections have lifecycles. A context manager groups setup and cleanup so cleanup runs when control leaves the with block, including when an exception occurs.` },
    prediction: { question: `What does a context manager primarily help manage?`, options: [`A resource's setup and cleanup`, `The names of all variables`, `The order of imports`, `The speed of every loop`], correct: 0, explanation: `Context managers provide a structured resource lifecycle.` },
    quiz: { question: `Which protocol methods are associated with a context manager?`, options: [`__enter__ and __exit__`, `__iter__ and __next__`, `__add__ and __sub__`, `__str__ and __repr__`], correct: 0, explanation: `The with statement uses __enter__ and __exit__ on a context manager.` },
    examples: [{ title: `Core example`, code: `with open("harbor-log.txt", "w", encoding="utf-8") as file:
    file.write("Dock ready")

print("The file block has finished")`, explanation: `Files, locks, and connections have lifecycles. A context manager groups setup and cleanup so cleanup runs when control leaves the with block, including when an exception occurs.`, whatPythonDoes: `The file is opened before the block and closed when the block exits. The context manager handles cleanup even if the block exits because of an exception.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can a program guarantee that resources are cleaned up?`, code: `with open("harbor-log.txt", "w", encoding="utf-8") as file:
    file.write("Dock ready")

print("The file block has finished")`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The file is opened before the block and closed when the block exits. The context manager handles cleanup even if the block exits because of an exception.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Use a with block to work with a file, then explain when the file is closed.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `with open("harbor-log.txt", "w", encoding="utf-8") as file:
    file.write("Dock ready")

print("The file block has finished")`, points: 10 }],
    quizzes: [{ question: `Which protocol methods are associated with a context manager?`, options: [`__enter__ and __exit__`, `__iter__ and __next__`, `__add__ and __sub__`, `__str__ and __repr__`], correct: 0, explanation: `The with statement uses __enter__ and __exit__ on a context manager.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  27: {
    question: `Why describe a text pattern instead of checking every character manually?`,
    why: `Regular expressions give a compact language for finding structured patterns inside larger text.`,
    steps: [`Create a pattern for three digits, search a string, and inspect whether a match exists.`],
    code: `import re
print(bool(re.search(r'\\d{3}', 'Dock 123')))`,
    whatPythonDoes: `The pattern describes the shape; the search engine looks for text that fits that shape.`,
    exercise: `A shipment code contains exactly three digits somewhere inside a message. What should describe the rule?`,
    answer: `A regular expression such as \\d{3}.`,
    explanation: `Regex is useful when the structure of the text matters more than its exact wording.`,
    prediction: {

      question: `Before you run the example, predict: Why describe a text pattern instead of checking every character manually?`,

      options: [`A regular expression such as \\d{3}.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Regex is useful when the structure of the text matters more than its exact wording.`

    },

    quiz: {
      question: `Why describe a text pattern instead of checking every character manually?`,
      options: [`A regular expression such as \\d{3}.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Regex is useful when the structure of the text matters more than its exact wording.`
    }
  },
  28: {
    question: `Why learn HTTP before building web integrations?`,
    why: `HTTP defines the conversation: method, URL, headers, status, and body each carry meaning.`,
    steps: [`Observe a request and response separately; then change one part and predict what should happen.`],
    code: `# GET asks for a representation
# POST commonly sends data to create/process something`,
    whatPythonDoes: `A 404 and a 500 both mean failure, but they communicate different causes.`,
    exercise: `If the resource cannot be found, which status family should you investigate?`,
    answer: `The 4xx client-error family, commonly 404 for not found.`,
    explanation: `HTTP is the grammar used by many web services.`,
    prediction: {

      question: `Before you run the example, predict: Why learn HTTP before building web integrations?`,

      options: [`The 4xx client-error family, commonly 404 for not found.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `HTTP is the grammar used by many web services.`

    },

    quiz: {
      question: `Why learn HTTP before building web integrations?`,
      options: [`The 4xx client-error family, commonly 404 for not found.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `HTTP is the grammar used by many web services.`
    }
  },
  29: {
    question: `Why make an API resource-oriented?`,
    why: `Consistent resources make an interface easier to predict, learn, and integrate.`,
    steps: [`Choose nouns for resources, HTTP methods for actions, status codes for outcomes, and stable response shapes.`],
    code: `# GET /vessels
# GET /vessels/42
# POST /vessels`,
    whatPythonDoes: `A client can learn one pattern and apply it to related resources.`,
    exercise: `If /vessels/42 identifies one vessel, what should the URL primarily describe?`,
    answer: `The resource, not an arbitrary function name.`,
    explanation: `A predictable API reduces cognitive load for consumers.`,
    prediction: {

      question: `Before you run the example, predict: Why make an API resource-oriented?`,

      options: [`The resource, not an arbitrary function name.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `A predictable API reduces cognitive load for consumers.`

    },

    quiz: {
      question: `Why make an API resource-oriented?`,
      options: [`The resource, not an arbitrary function name.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `A predictable API reduces cognitive load for consumers.`
    }
  },
  30: {
    question: `Why test code that already appears to work?`,
    why: `A manual success proves one path; tests preserve expected behavior when the code changes later.`,
    steps: [`Write a small input/output expectation, run it, then change the implementation and see whether the test catches the regression.`],
    code: `def remaining(a, b):
    return a - b

assert remaining(10, 3) == 7`,
    whatPythonDoes: `The assertion records a contract that Python can check repeatedly.`,
    exercise: `If a refactor changes a correct result from 7 to 8, what should tell you immediately?`,
    answer: `A failing test.`,
    explanation: `Tests protect behavior against accidental changes.`,
    prediction: {

      question: `Before you run the example, predict: Why test code that already appears to work?`,

      options: [`A failing test.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Tests protect behavior against accidental changes.`

    },

    quiz: {
      question: `Why test code that already appears to work?`,
      options: [`A failing test.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Tests protect behavior against accidental changes.`
    }
  },
  31: {
    question: `Why debug systematically instead of changing random lines?`,
    why: `Random changes can hide the original cause. Evidence narrows the search.`,
    steps: [`Reproduce the failure, isolate the smallest failing case, inspect values, form one hypothesis, test it, then fix.`],
    code: `value = {'count': 3}
print(value['count'])`,
    whatPythonDoes: `A debugger or carefully placed inspection lets you see what the program actually contains.`,
    exercise: `If the result is wrong only for one input, what should you capture first?`,
    answer: `That exact input and the values produced along the failing path.`,
    explanation: `Debugging is a reasoning process.`,
    prediction: {

      question: `Before you run the example, predict: Why debug systematically instead of changing random lines?`,

      options: [`That exact input and the values produced along the failing path.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Debugging is a reasoning process.`

    },

    quiz: {
      question: `Why debug systematically instead of changing random lines?`,
      options: [`That exact input and the values produced along the failing path.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Debugging is a reasoning process.`
    }
  },
  32: {
    question: `How can type hints communicate a function's contract?`,
    why: `Type hints document the expected shape of inputs and outputs and allow static analysis tools to find mismatches. They do not normally enforce types at runtime. Generics and protocols let annotations describe reusable interfaces.`,
    steps: [`Annotate parameters and return values.`, `Use Optional or a union when more than one type is valid.`, `Use generics when a function preserves a relationship between input and output types.`, `Use Protocol to describe behaviour rather than a concrete class hierarchy.`, `Treat annotations as a communication and tooling aid, not automatic runtime validation.`],
    code: `def average(values: list[float]) -> float:
    if not values:
        raise ValueError("values cannot be empty")
    return sum(values) / len(values)

print(average([8.0, 10.0, 12.0]))`,
    whatPythonDoes: `The annotations describe a list of floating-point values and a floating-point result. Python still executes the function normally; a type checker can inspect the declared contract.`,
    exercise: { title: `32 · Apply the idea`, prompt: `Add parameter and return annotations to a function, then identify which guarantees still require runtime checks.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Type hints document the expected shape of inputs and outputs and allow static analysis tools to find mismatches. They do not normally enforce types at runtime. Generics and protocols let annotations describe reusable interfaces.` },
    prediction: { question: `Do Python type hints automatically enforce types at runtime?`, options: [`No, not by themselves`, `Yes, every call is rejected if types differ`, `Only for strings`, `Only inside classes`], correct: 0, explanation: `Type hints are primarily for documentation and static analysis unless a separate runtime tool enforces them.` },
    quiz: { question: `What does a Protocol describe?`, options: [`An interface defined by supported behaviour`, `A database table`, `A Python installation`, `A required file extension`], correct: 0, explanation: `Protocols describe structural interfaces based on the operations an object supports.` },
    examples: [{ title: `Core example`, code: `def average(values: list[float]) -> float:
    if not values:
        raise ValueError("values cannot be empty")
    return sum(values) / len(values)

print(average([8.0, 10.0, 12.0]))`, explanation: `Type hints document the expected shape of inputs and outputs and allow static analysis tools to find mismatches. They do not normally enforce types at runtime. Generics and protocols let annotations describe reusable interfaces.`, whatPythonDoes: `The annotations describe a list of floating-point values and a floating-point result. Python still executes the function normally; a type checker can inspect the declared contract.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can type hints communicate a function's contract?`, code: `def average(values: list[float]) -> float:
    if not values:
        raise ValueError("values cannot be empty")
    return sum(values) / len(values)

print(average([8.0, 10.0, 12.0]))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The annotations describe a list of floating-point values and a floating-point result. Python still executes the function normally; a type checker can inspect the declared contract.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Add parameter and return annotations to a function, then identify which guarantees still require runtime checks.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `def average(values: list[float]) -> float:
    if not values:
        raise ValueError("values cannot be empty")
    return sum(values) / len(values)

print(average([8.0, 10.0, 12.0]))`, points: 10 }],
    quizzes: [{ question: `What does a Protocol describe?`, options: [`An interface defined by supported behaviour`, `A database table`, `A Python installation`, `A required file extension`], correct: 0, explanation: `Protocols describe structural interfaces based on the operations an object supports.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  33: {
    question: `Why use SQL instead of loading every record and filtering in Python?`,
    why: `The database can search, filter, sort, and aggregate data close to where it is stored.`,
    steps: [`State the question, express the filter, run the query, and inspect only the rows you need.`],
    code: `SELECT name FROM vessels WHERE status = 'ready';`,
    whatPythonDoes: `The database engine can perform the filtering before sending results back to your program.`,
    exercise: `A table has ten million rows but you need five. Where should the filtering happen?`,
    answer: `In the database query.`,
    explanation: `SQL describes the data question so the database can execute it efficiently.`,
    prediction: {

      question: `Before you run the example, predict: Why use SQL instead of loading every record and filtering in Python?`,

      options: [`In the database query.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `SQL describes the data question so the database can execute it efficiently.`

    },

    quiz: {
      question: `Why use SQL instead of loading every record and filtering in Python?`,
      options: [`In the database query.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `SQL describes the data question so the database can execute it efficiently.`
    }
  },
  34: {
    question: `Why start with SQLite?`,
    why: `SQLite provides a real relational database without requiring a separate server, making it ideal for learning and small applications.`,
    steps: [`Create a database, create a table, insert a row, query it, then inspect the result.`],
    code: `import sqlite3
con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE dock (name TEXT)')
con.execute("INSERT INTO dock VALUES ('A')")
print(con.execute('SELECT name FROM dock').fetchone()[0])`,
    whatPythonDoes: `SQL statements describe database operations while Python manages the connection.`,
    exercise: `If your small local tool needs durable structured data but not a database server, what could be a simple starting point?`,
    answer: `SQLite.`,
    explanation: `SQLite teaches real relational concepts with very little setup.`,
    prediction: {

      question: `Before you run the example, predict: Why start with SQLite?`,

      options: [`SQLite.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `SQLite teaches real relational concepts with very little setup.`

    },

    quiz: {
      question: `Why start with SQLite?`,
      options: [`SQLite.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `SQLite teaches real relational concepts with very little setup.`
    }
  },
  35: {
    question: `How does a server database support shared application data?`,
    why: `A server database supports concurrent clients, access control, transactions, indexes, backups, and operational management. MySQL uses relational tables and SQL, so schema design and parameterised queries remain central.`,
    steps: [`Connect using a configured database account with only the permissions the application needs.`, `Design tables, primary keys, foreign keys, and indexes around real queries.`, `Use parameterised statements rather than concatenating user input into SQL.`, `Group related writes in transactions.`, `Plan backups, migrations, monitoring, and connection handling.`],
    code: `# Example parameterised query shape using a DB-API cursor
query = "SELECT name FROM vessels WHERE status = %s"
params = ("ready",)
# cursor.execute(query, params)
print(query, params)`,
    whatPythonDoes: `The SQL statement contains a placeholder while the parameter value is supplied separately. A MySQL driver binds the value safely when execute is called.`,
    exercise: { title: `35 · Apply the idea`, prompt: `Design a vessels table with a primary key and status column, then write a parameterised query that selects ready vessels.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `A server database supports concurrent clients, access control, transactions, indexes, backups, and operational management. MySQL uses relational tables and SQL, so schema design and parameterised queries remain central.` },
    prediction: { question: `Why use parameterised SQL?`, options: [`To keep data values separate from SQL syntax`, `To make every query run without a database`, `To automatically create indexes`, `To avoid transactions`], correct: 0, explanation: `Parameter binding prevents user-provided values from being interpreted as SQL syntax.` },
    quiz: { question: `What does a transaction provide?`, options: [`A unit of work that can be committed or rolled back`, `A replacement for a primary key`, `Automatic schema design`, `A way to store Python functions`], correct: 0, explanation: `Transactions group operations into a consistency boundary.` },
    examples: [{ title: `Core example`, code: `# Example parameterised query shape using a DB-API cursor
query = "SELECT name FROM vessels WHERE status = %s"
params = ("ready",)
# cursor.execute(query, params)
print(query, params)`, explanation: `A server database supports concurrent clients, access control, transactions, indexes, backups, and operational management. MySQL uses relational tables and SQL, so schema design and parameterised queries remain central.`, whatPythonDoes: `The SQL statement contains a placeholder while the parameter value is supplied separately. A MySQL driver binds the value safely when execute is called.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How does a server database support shared application data?`, code: `# Example parameterised query shape using a DB-API cursor
query = "SELECT name FROM vessels WHERE status = %s"
params = ("ready",)
# cursor.execute(query, params)
print(query, params)`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The SQL statement contains a placeholder while the parameter value is supplied separately. A MySQL driver binds the value safely when execute is called.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Design a vessels table with a primary key and status column, then write a parameterised query that selects ready vessels.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `# Example parameterised query shape using a DB-API cursor
query = "SELECT name FROM vessels WHERE status = %s"
params = ("ready",)
# cursor.execute(query, params)
print(query, params)`, points: 10 }],
    quizzes: [{ question: `What does a transaction provide?`, options: [`A unit of work that can be committed or rolled back`, `A replacement for a primary key`, `Automatic schema design`, `A way to store Python functions`], correct: 0, explanation: `Transactions group operations into a consistency boundary.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  36: {
    question: `Why store a document as one object?`,
    why: `Some application data is naturally nested and may not share exactly the same fields across records.`,
    steps: [`Represent a record as a document, query a field, and update a nested value.`],
    code: `document = {'vessel': {'name': 'Aurora', 'tags': ['night']}}
print(document['vessel']['name'])`,
    whatPythonDoes: `A document model keeps related nested information together.`,
    exercise: `If each product has different optional attributes, why can a document shape be convenient?`,
    answer: `The record can naturally contain only the attributes it has.`,
    explanation: `Document modeling is about matching storage structure to data shape.`,
    prediction: {

      question: `Before you run the example, predict: Why store a document as one object?`,

      options: [`The record can naturally contain only the attributes it has.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Document modeling is about matching storage structure to data shape.`

    },

    quiz: {
      question: `Why store a document as one object?`,
      options: [`The record can naturally contain only the attributes it has.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Document modeling is about matching storage structure to data shape.`
    }
  },
  37: {
    question: `How can database access stay separate from application logic?`,
    why: `A data-access layer centralises queries, connection handling, and transaction boundaries. SQLAlchemy provides Core and ORM tools that can map database operations to reusable Python interfaces.`,
    steps: [`Keep database connection configuration outside business rules.`, `Represent tables and relationships deliberately.`, `Use a session or connection with a clear lifecycle.`, `Group related writes in a transaction.`, `Return application-friendly data rather than leaking database details everywhere.`],
    code: `from sqlalchemy import create_engine, text

engine = create_engine("sqlite:///harbor.db")
with engine.begin() as connection:
    connection.execute(
        text("CREATE TABLE IF NOT EXISTS vessels (name TEXT)")
    )
    connection.execute(
        text("INSERT INTO vessels (name) VALUES (:name)"),
        {"name": "Aurora"},
    )`,
    whatPythonDoes: `create_engine configures the connection source. engine.begin() provides a transaction scope, and parameter binding keeps data separate from SQL syntax.`,
    exercise: { title: `37 · Apply the idea`, prompt: `Sketch a repository function that inserts and retrieves a vessel without placing SQL statements in a user-interface component.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `A data-access layer centralises queries, connection handling, and transaction boundaries. SQLAlchemy provides Core and ORM tools that can map database operations to reusable Python interfaces.` },
    prediction: { question: `Why use a transaction boundary?`, options: [`To group related operations into a commit or rollback unit`, `To make SQL run without a database`, `To convert every row into a class`, `To avoid parameter binding`], correct: 0, explanation: `A transaction keeps related database changes consistent as a unit.` },
    quiz: { question: `Why separate data access from business logic?`, options: [`It isolates persistence details and makes behaviour easier to test`, `It removes the need for queries`, `It guarantees zero database errors`, `It makes every function asynchronous`], correct: 0, explanation: `A data-access layer reduces coupling and gives tests a clear boundary.` },
    examples: [{ title: `Core example`, code: `from sqlalchemy import create_engine, text

engine = create_engine("sqlite:///harbor.db")
with engine.begin() as connection:
    connection.execute(
        text("CREATE TABLE IF NOT EXISTS vessels (name TEXT)")
    )
    connection.execute(
        text("INSERT INTO vessels (name) VALUES (:name)"),
        {"name": "Aurora"},
    )`, explanation: `A data-access layer centralises queries, connection handling, and transaction boundaries. SQLAlchemy provides Core and ORM tools that can map database operations to reusable Python interfaces.`, whatPythonDoes: `create_engine configures the connection source. engine.begin() provides a transaction scope, and parameter binding keeps data separate from SQL syntax.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can database access stay separate from application logic?`, code: `from sqlalchemy import create_engine, text

engine = create_engine("sqlite:///harbor.db")
with engine.begin() as connection:
    connection.execute(
        text("CREATE TABLE IF NOT EXISTS vessels (name TEXT)")
    )
    connection.execute(
        text("INSERT INTO vessels (name) VALUES (:name)"),
        {"name": "Aurora"},
    )`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `create_engine configures the connection source. engine.begin() provides a transaction scope, and parameter binding keeps data separate from SQL syntax.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Sketch a repository function that inserts and retrieves a vessel without placing SQL statements in a user-interface component.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `from sqlalchemy import create_engine, text

engine = create_engine("sqlite:///harbor.db")
with engine.begin() as connection:
    connection.execute(
        text("CREATE TABLE IF NOT EXISTS vessels (name TEXT)")
    )
    connection.execute(
        text("INSERT INTO vessels (name) VALUES (:name)"),
        {"name": "Aurora"},
    )`, points: 10 }],
    quizzes: [{ question: `Why separate data access from business logic?`, options: [`It isolates persistence details and makes behaviour easier to test`, `It removes the need for queries`, `It guarantees zero database errors`, `It makes every function asynchronous`], correct: 0, explanation: `A data-access layer reduces coupling and gives tests a clear boundary.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  38: {
    question: `Why calculate statistics instead of relying on a single number?`,
    why: `A single measurement can hide variation, unusual values, and the shape of the data.`,
    steps: [`Start with a collection, calculate a summary, then ask what information that summary leaves out.`],
    code: `values = [8, 9, 10, 40]
print(sum(values) / len(values))`,
    whatPythonDoes: `The mean summarizes the group, but the 40 also tells you the data is uneven.`,
    exercise: `Two teams have the same average but very different spreads. What did the average fail to show?`,
    answer: `Variation or distribution.`,
    explanation: `Statistics helps you reason about a collection rather than one observation.`,
    prediction: {

      question: `Before you run the example, predict: Why calculate statistics instead of relying on a single number?`,

      options: [`Variation or distribution.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Statistics helps you reason about a collection rather than one observation.`

    },

    quiz: {
      question: `Why calculate statistics instead of relying on a single number?`,
      options: [`Variation or distribution.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Statistics helps you reason about a collection rather than one observation.`
    }
  },
  39: {
    question: `Why use NumPy arrays instead of ordinary Python lists for numerical work?`,
    why: `Numerical workloads often need compact storage and fast operations over many values.`,
    steps: [`Create an array, perform one vectorized operation, and compare the idea with a Python loop.`],
    code: `import numpy as np
values = np.array([1,2,3,4])
print(values * 2)`,
    whatPythonDoes: `The array operation applies to the whole collection without manually writing the loop.`,
    exercise: `If every value needs the same numerical transformation, what does vectorization let you express?`,
    answer: `The operation on the whole array.`,
    explanation: `NumPy turns many numerical operations into array-level expressions.`,
    prediction: {

      question: `Before you run the example, predict: Why use NumPy arrays instead of ordinary Python lists for numerical work?`,

      options: [`The operation on the whole array.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `NumPy turns many numerical operations into array-level expressions.`

    },

    quiz: {
      question: `Why use NumPy arrays instead of ordinary Python lists for numerical work?`,
      options: [`The operation on the whole array.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `NumPy turns many numerical operations into array-level expressions.`
    }
  },
  40: {
    question: `Why use a dataframe for tabular data?`,
    why: `Rows and columns have structure that becomes cumbersome to manage with nested lists alone.`,
    steps: [`Load a table, select a column, filter rows, and inspect the resulting table.`],
    code: `import pandas as pd
df = pd.DataFrame({'dock':['A','B'], 'load':[10,18]})
print(df[df['load'] > 10])`,
    whatPythonDoes: `Pandas keeps labels and tabular operations together so transformations read close to the question being asked.`,
    exercise: `If you need every dock whose load exceeds 10, what should the code express directly?`,
    answer: `A filter over the load column.`,
    explanation: `Pandas turns common table questions into composable operations.`,
    prediction: {

      question: `Before you run the example, predict: Why use a dataframe for tabular data?`,

      options: [`A filter over the load column.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Pandas turns common table questions into composable operations.`

    },

    quiz: {
      question: `Why use a dataframe for tabular data?`,
      options: [`A filter over the load column.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Pandas turns common table questions into composable operations.`
    }
  },
  41: {
    question: `Why visualize data when the numbers are already available?`,
    why: `A table can hide trends that become obvious when values are placed on a visual scale.`,
    steps: [`Choose the question, select the relevant values, create a chart, then interpret what the visual reveals.`],
    code: `import matplotlib.pyplot as plt
plt.plot([1,2,3], [4,7,6])
plt.title('Dock activity')
plt.show()`,
    whatPythonDoes: `The chart is not the conclusion; it is a tool for noticing patterns and asking better questions.`,
    exercise: `If activity rises for three days and suddenly falls, what can a chart reveal faster than a raw list?`,
    answer: `The shape and timing of the trend.`,
    explanation: `Visualization supports reasoning; it does not replace it.`,
    prediction: {

      question: `Before you run the example, predict: Why visualize data when the numbers are already available?`,

      options: [`The shape and timing of the trend.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Visualization supports reasoning; it does not replace it.`

    },

    quiz: {
      question: `Why visualize data when the numbers are already available?`,
      options: [`The shape and timing of the trend.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Visualization supports reasoning; it does not replace it.`
    }
  },
  42: {
    question: `How do you turn raw data into a defensible insight?`,
    why: `An analysis is more than producing a chart or a mean. It needs a clear question, traceable acquisition, appropriate cleaning, transparent transformations, suitable summaries, and an explanation that acknowledges limitations.`,
    steps: [`State the question the analysis is intended to answer.`, `Inspect the source and record its provenance.`, `Check missing values, types, duplicates, and suspicious ranges.`, `Transform data with reproducible steps.`, `Choose summaries and visualisations that answer the question.`, `Explain the result and its limitations.`],
    code: `records = [
    {"dock": "A", "load": 12},
    {"dock": "B", "load": 18},
    {"dock": "C", "load": 9},
]

loads = [row["load"] for row in records]
print("mean load:", sum(loads) / len(loads))
print("highest load:", max(loads))`,
    whatPythonDoes: `The program derives summaries from the source records. A sound analysis would also verify the records, define what load means, and explain whether this small sample supports the conclusion.`,
    exercise: { title: `42 · Apply the idea`, prompt: `Write a short analysis plan that states a question, data checks, one transformation, one summary, and a limitation.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `An analysis is more than producing a chart or a mean. It needs a clear question, traceable acquisition, appropriate cleaning, transparent transformations, suitable summaries, and an explanation that acknowledges limitations.` },
    prediction: { question: `What should come before choosing a chart?`, options: [`A clear analytical question`, `A preferred colour palette`, `A random sample row`, `A model name`], correct: 0, explanation: `The question determines which summary or visualisation is appropriate.` },
    quiz: { question: `Why document cleaning and transformation steps?`, options: [`So the analysis can be reviewed and reproduced`, `So the raw data can be hidden`, `So every dataset has identical values`, `So charts need no labels`], correct: 0, explanation: `Traceable steps make the analysis reproducible and auditable.` },
    examples: [{ title: `Core example`, code: `records = [
    {"dock": "A", "load": 12},
    {"dock": "B", "load": 18},
    {"dock": "C", "load": 9},
]

loads = [row["load"] for row in records]
print("mean load:", sum(loads) / len(loads))
print("highest load:", max(loads))`, explanation: `An analysis is more than producing a chart or a mean. It needs a clear question, traceable acquisition, appropriate cleaning, transparent transformations, suitable summaries, and an explanation that acknowledges limitations.`, whatPythonDoes: `The program derives summaries from the source records. A sound analysis would also verify the records, define what load means, and explain whether this small sample supports the conclusion.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How do you turn raw data into a defensible insight?`, code: `records = [
    {"dock": "A", "load": 12},
    {"dock": "B", "load": 18},
    {"dock": "C", "load": 9},
]

loads = [row["load"] for row in records]
print("mean load:", sum(loads) / len(loads))
print("highest load:", max(loads))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The program derives summaries from the source records. A sound analysis would also verify the records, define what load means, and explain whether this small sample supports the conclusion.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Write a short analysis plan that states a question, data checks, one transformation, one summary, and a limitation.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `records = [
    {"dock": "A", "load": 12},
    {"dock": "B", "load": 18},
    {"dock": "C", "load": 9},
]

loads = [row["load"] for row in records]
print("mean load:", sum(loads) / len(loads))
print("highest load:", max(loads))`, points: 10 }],
    quizzes: [{ question: `Why document cleaning and transformation steps?`, options: [`So the analysis can be reviewed and reproduced`, `So the raw data can be hidden`, `So every dataset has identical values`, `So charts need no labels`], correct: 0, explanation: `Traceable steps make the analysis reproducible and auditable.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  43: {
    question: `How can complexity help predict whether an algorithm will scale?`,
    why: `Time and space complexity describe how resource use grows with input size. Big-O notation focuses on growth rather than a single machine's measured runtime. It helps compare approaches before implementation details dominate.`,
    steps: [`Identify the input size variable n.`, `Count how many times the core operation runs.`, `Recognise constant, logarithmic, linear, and quadratic growth patterns.`, `Consider auxiliary memory as well as time.`, `Measure real implementations after reasoning about their growth.`],
    code: `def contains_duplicate(values):
    seen = set()
    for value in values:
        if value in seen:
            return True
        seen.add(value)
    return False

print(contains_duplicate([3, 8, 3]))`,
    whatPythonDoes: `The loop visits each value once on average, and set membership is average-case constant time. The overall expected time grows linearly with the number of values, with additional storage for seen values.`,
    exercise: { title: `43 · Apply the idea`, prompt: `Compare a nested-loop duplicate check with a set-based check and explain how their growth differs.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Time and space complexity describe how resource use grows with input size. Big-O notation focuses on growth rather than a single machine's measured runtime. It helps compare approaches before implementation details dominate.` },
    prediction: { question: `What does Big-O primarily describe?`, options: [`How resource use grows with input size`, `The exact runtime on one laptop`, `The number of comments in code`, `The size of a source file`], correct: 0, explanation: `Big-O describes an algorithm's growth rate as input size increases.` },
    quiz: { question: `What is the expected time complexity of scanning a list once?`, options: [`O(n)`, `O(1)`, `O(n²)`, `O(2ⁿ)`], correct: 0, explanation: `A single pass performs work proportional to the number of elements.` },
    examples: [{ title: `Core example`, code: `def contains_duplicate(values):
    seen = set()
    for value in values:
        if value in seen:
            return True
        seen.add(value)
    return False

print(contains_duplicate([3, 8, 3]))`, explanation: `Time and space complexity describe how resource use grows with input size. Big-O notation focuses on growth rather than a single machine's measured runtime. It helps compare approaches before implementation details dominate.`, whatPythonDoes: `The loop visits each value once on average, and set membership is average-case constant time. The overall expected time grows linearly with the number of values, with additional storage for seen values.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can complexity help predict whether an algorithm will scale?`, code: `def contains_duplicate(values):
    seen = set()
    for value in values:
        if value in seen:
            return True
        seen.add(value)
    return False

print(contains_duplicate([3, 8, 3]))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The loop visits each value once on average, and set membership is average-case constant time. The overall expected time grows linearly with the number of values, with additional storage for seen values.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Compare a nested-loop duplicate check with a set-based check and explain how their growth differs.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `def contains_duplicate(values):
    seen = set()
    for value in values:
        if value in seen:
            return True
        seen.add(value)
    return False

print(contains_duplicate([3, 8, 3]))`, points: 10 }],
    quizzes: [{ question: `What is the expected time complexity of scanning a list once?`, options: [`O(n)`, `O(1)`, `O(n²)`, `O(2ⁿ)`], correct: 0, explanation: `A single pass performs work proportional to the number of elements.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  44: {
    question: `How do data structures change the operations a program can perform efficiently?`,
    why: `A data structure organises values around the operations that matter. Stacks are last-in-first-out, queues are first-in-first-out, hash tables support fast average lookup, and heaps expose the highest- or lowest-priority item efficiently.`,
    steps: [`Choose the operations the application needs most often.`, `Use a stack for last-in-first-out work.`, `Use a queue for first-in-first-out work.`, `Use a dictionary for key-based lookup.`, `Use a heap when repeatedly retrieving a priority item matters.`],
    code: `from collections import deque

stack = []
stack.append("first")
stack.append("second")
print(stack.pop())

queue = deque(["first", "second"])
print(queue.popleft())`,
    whatPythonDoes: `The stack removes the most recently added item. The queue removes the earliest item. The chosen structure determines the order in which items are processed.`,
    exercise: { title: `44 · Apply the idea`, prompt: `Model a browser back-history with a stack and a print-job line with a queue. Explain why each structure fits.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `A data structure organises values around the operations that matter. Stacks are last-in-first-out, queues are first-in-first-out, hash tables support fast average lookup, and heaps expose the highest- or lowest-priority item efficiently.` },
    prediction: { question: `Which structure follows last-in-first-out order?`, options: [`Stack`, `Queue`, `Heap`, `Graph`], correct: 0, explanation: `A stack removes the most recently added item first.` },
    quiz: { question: `Which Python built-in is commonly used for key-value hash lookup?`, options: [`dict`, `tuple`, `range`, `str`], correct: 0, explanation: `Dictionaries provide key-based lookup using a hash table implementation.` },
    examples: [{ title: `Core example`, code: `from collections import deque

stack = []
stack.append("first")
stack.append("second")
print(stack.pop())

queue = deque(["first", "second"])
print(queue.popleft())`, explanation: `A data structure organises values around the operations that matter. Stacks are last-in-first-out, queues are first-in-first-out, hash tables support fast average lookup, and heaps expose the highest- or lowest-priority item efficiently.`, whatPythonDoes: `The stack removes the most recently added item. The queue removes the earliest item. The chosen structure determines the order in which items are processed.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How do data structures change the operations a program can perform efficiently?`, code: `from collections import deque

stack = []
stack.append("first")
stack.append("second")
print(stack.pop())

queue = deque(["first", "second"])
print(queue.popleft())`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The stack removes the most recently added item. The queue removes the earliest item. The chosen structure determines the order in which items are processed.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Model a browser back-history with a stack and a print-job line with a queue. Explain why each structure fits.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `from collections import deque

stack = []
stack.append("first")
stack.append("second")
print(stack.pop())

queue = deque(["first", "second"])
print(queue.popleft())`, points: 10 }],
    quizzes: [{ question: `Which Python built-in is commonly used for key-value hash lookup?`, options: [`dict`, `tuple`, `range`, `str`], correct: 0, explanation: `Dictionaries provide key-based lookup using a hash table implementation.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  45: {
    question: `How can trees and graphs represent hierarchical and connected information?`,
    why: `Trees represent parent-child structure, while graphs represent general relationships between nodes. Traversal algorithms such as depth-first search and breadth-first search explore these structures in different orders.`,
    steps: [`Represent each node and its connections explicitly.`, `Use a tree when each child belongs to a parent hierarchy.`, `Use a graph when nodes can have general relationships or cycles.`, `Trace depth-first search with a stack or recursion.`, `Trace breadth-first search with a queue.`],
    code: `from collections import deque

graph = {
    "Harbor": ["North Dock", "South Dock"],
    "North Dock": ["Warehouse"],
    "South Dock": [],
    "Warehouse": [],
}

queue = deque(["Harbor"])
visited = set()
while queue:
    node = queue.popleft()
    if node in visited:
        continue
    visited.add(node)
    print(node)
    queue.extend(graph[node])`,
    whatPythonDoes: `The queue processes nodes in arrival order, producing a breadth-first traversal. The visited set prevents repeated processing if the graph contains cycles or shared neighbours.`,
    exercise: { title: `45 · Apply the idea`, prompt: `Draw a small graph, represent it with an adjacency list, and trace breadth-first traversal by hand.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Trees represent parent-child structure, while graphs represent general relationships between nodes. Traversal algorithms such as depth-first search and breadth-first search explore these structures in different orders.` },
    prediction: { question: `Which structure is commonly used for breadth-first search?`, options: [`Queue`, `Stack only`, `String`, `Tuple`], correct: 0, explanation: `A queue processes discovered nodes in first-in-first-out order.` },
    quiz: { question: `Why track visited nodes in graph traversal?`, options: [`To avoid repeatedly processing nodes and cycles`, `To sort node names alphabetically`, `To remove every edge`, `To make the graph a tree`], correct: 0, explanation: `A visited set prevents cycles from causing repeated or infinite traversal.` },
    examples: [{ title: `Core example`, code: `from collections import deque

graph = {
    "Harbor": ["North Dock", "South Dock"],
    "North Dock": ["Warehouse"],
    "South Dock": [],
    "Warehouse": [],
}

queue = deque(["Harbor"])
visited = set()
while queue:
    node = queue.popleft()
    if node in visited:
        continue
    visited.add(node)
    print(node)
    queue.extend(graph[node])`, explanation: `Trees represent parent-child structure, while graphs represent general relationships between nodes. Traversal algorithms such as depth-first search and breadth-first search explore these structures in different orders.`, whatPythonDoes: `The queue processes nodes in arrival order, producing a breadth-first traversal. The visited set prevents repeated processing if the graph contains cycles or shared neighbours.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can trees and graphs represent hierarchical and connected information?`, code: `from collections import deque

graph = {
    "Harbor": ["North Dock", "South Dock"],
    "North Dock": ["Warehouse"],
    "South Dock": [],
    "Warehouse": [],
}

queue = deque(["Harbor"])
visited = set()
while queue:
    node = queue.popleft()
    if node in visited:
        continue
    visited.add(node)
    print(node)
    queue.extend(graph[node])`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The queue processes nodes in arrival order, producing a breadth-first traversal. The visited set prevents repeated processing if the graph contains cycles or shared neighbours.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Draw a small graph, represent it with an adjacency list, and trace breadth-first traversal by hand.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `from collections import deque

graph = {
    "Harbor": ["North Dock", "South Dock"],
    "North Dock": ["Warehouse"],
    "South Dock": [],
    "Warehouse": [],
}

queue = deque(["Harbor"])
visited = set()
while queue:
    node = queue.popleft()
    if node in visited:
        continue
    visited.add(node)
    print(node)
    queue.extend(graph[node])`, points: 10 }],
    quizzes: [{ question: `Why track visited nodes in graph traversal?`, options: [`To avoid repeatedly processing nodes and cycles`, `To sort node names alphabetically`, `To remove every edge`, `To make the graph a tree`], correct: 0, explanation: `A visited set prevents cycles from causing repeated or infinite traversal.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  46: {
    question: `How can a difficult programming problem be solved systematically?`,
    why: `Reliable problem solving starts by clarifying inputs, outputs, constraints, and edge cases. Decomposition reduces the problem into smaller parts. Invariants, recursion, backtracking, and dynamic programming provide strategies for reasoning about correctness and repeated work.`,
    steps: [`Restate the problem and identify input and output.`, `List constraints and edge cases before coding.`, `Create a small example and trace the expected result.`, `Break the solution into smaller functions or decisions.`, `Use an invariant or recurrence to explain correctness.`, `Test boundary cases and compare complexity.`],
    code: `def binary_search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        middle = (low + high) // 2
        if values[middle] == target:
            return middle
        if values[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return -1

print(binary_search([2, 4, 6, 8, 10], 8))`,
    whatPythonDoes: `Each iteration discards half of the remaining sorted search range. The loop invariant is that, if the target exists, it remains within low through high.`,
    exercise: { title: `46 · Apply the idea`, prompt: `Explain the binary-search invariant and test the empty list, first item, last item, and missing target.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Reliable problem solving starts by clarifying inputs, outputs, constraints, and edge cases. Decomposition reduces the problem into smaller parts. Invariants, recursion, backtracking, and dynamic programming provide strategies for reasoning about correctness and repeated work.` },
    prediction: { question: `What is a useful first step before coding a solution?`, options: [`Clarify inputs, outputs, and constraints`, `Choose variable names randomly`, `Optimise before understanding the problem`, `Skip edge cases`], correct: 0, explanation: `A precise problem statement gives the implementation a target and exposes constraints.` },
    quiz: { question: `What does a loop invariant help establish?`, options: [`A property that remains true across iterations`, `The colour of the output`, `The number of files in a project`, `The Python version`], correct: 0, explanation: `An invariant is a property maintained by each iteration and used in correctness reasoning.` },
    examples: [{ title: `Core example`, code: `def binary_search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        middle = (low + high) // 2
        if values[middle] == target:
            return middle
        if values[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return -1

print(binary_search([2, 4, 6, 8, 10], 8))`, explanation: `Reliable problem solving starts by clarifying inputs, outputs, constraints, and edge cases. Decomposition reduces the problem into smaller parts. Invariants, recursion, backtracking, and dynamic programming provide strategies for reasoning about correctness and repeated work.`, whatPythonDoes: `Each iteration discards half of the remaining sorted search range. The loop invariant is that, if the target exists, it remains within low through high.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How can a difficult programming problem be solved systematically?`, code: `def binary_search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        middle = (low + high) // 2
        if values[middle] == target:
            return middle
        if values[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return -1

print(binary_search([2, 4, 6, 8, 10], 8))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `Each iteration discards half of the remaining sorted search range. The loop invariant is that, if the target exists, it remains within low through high.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Explain the binary-search invariant and test the empty list, first item, last item, and missing target.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `def binary_search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        middle = (low + high) // 2
        if values[middle] == target:
            return middle
        if values[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return -1

print(binary_search([2, 4, 6, 8, 10], 8))`, points: 10 }],
    quizzes: [{ question: `What does a loop invariant help establish?`, options: [`A property that remains true across iterations`, `The colour of the output`, `The number of files in a project`, `The Python version`], correct: 0, explanation: `An invariant is a property maintained by each iteration and used in correctness reasoning.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  47: {
    question: `Why use threads when async is not the whole answer?`,
    why: `Some blocking operations or libraries are easier to run concurrently with threads.`,
    steps: [`Start two independent tasks in separate threads, wait for them, then compare the total waiting time.`],
    code: `from concurrent.futures import ThreadPoolExecutor

def read_dock(name):
    return f'{name} ready'

with ThreadPoolExecutor(max_workers=2) as pool:
    print(list(pool.map(read_dock, ['A','B'])))`,
    whatPythonDoes: `Threads share the process memory, which makes communication convenient but also means shared state needs care.`,
    exercise: `Two blocking I/O tasks can wait independently. What can threads help overlap?`,
    answer: `Waiting time for independent blocking operations.`,
    explanation: `Threads are useful when the work or library is blocking.`,
    prediction: {

      question: `Before you run the example, predict: Why use threads when async is not the whole answer?`,

      options: [`Waiting time for independent blocking operations.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Threads are useful when the work or library is blocking.`

    },

    quiz: {
      question: `Why use threads when async is not the whole answer?`,
      options: [`Waiting time for independent blocking operations.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Threads are useful when the work or library is blocking.`
    }
  },
  48: {
    question: `Why does async code exist?`,
    why: `Some tasks spend time waiting for I/O. Async code lets the program make progress on other work during that wait.`,
    steps: [`Mark an operation async, await the slow operation, and run independent work without blocking the event loop.`],
    code: `import asyncio

async def ping():
    await asyncio.sleep(0.01)
    return 'pong'

print(asyncio.run(ping()))`,
    whatPythonDoes: `await pauses the current coroutine while other scheduled work can continue.`,
    exercise: `If a request spends most of its time waiting for a remote service, what resource can async code avoid leaving idle?`,
    answer: `The event loop thread.`,
    explanation: `Async is about managing waiting efficiently.`,
    prediction: {

      question: `Before you run the example, predict: Why does async code exist?`,

      options: [`The event loop thread.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Async is about managing waiting efficiently.`

    },

    quiz: {
      question: `Why does async code exist?`,
      options: [`The event loop thread.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Async is about managing waiting efficiently.`
    }
  },
  49: {
    question: `Why measure performance instead of guessing?`,
    why: `A slow program may spend time somewhere very different from where you expect.`,
    steps: [`Measure a baseline, locate the expensive operation, change one thing, measure again, and compare.`],
    code: `import time
start = time.perf_counter()
sum(range(100000))
print(time.perf_counter() - start)`,
    whatPythonDoes: `A measurement gives evidence about elapsed time; profiling can reveal where that time is spent.`,
    exercise: `If a program feels slow, what should you establish before rewriting large sections?`,
    answer: `A measured baseline and likely bottleneck.`,
    explanation: `Optimization should follow evidence.`,
    prediction: {

      question: `Before you run the example, predict: Why measure performance instead of guessing?`,

      options: [`A measured baseline and likely bottleneck.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Optimization should follow evidence.`

    },

    quiz: {
      question: `Why measure performance instead of guessing?`,
      options: [`A measured baseline and likely bottleneck.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Optimization should follow evidence.`
    }
  },
  50: {
    question: `What makes an application reliable beyond its happy path?`,
    why: `Reliable applications make configuration explicit, validate inputs, handle failures at boundaries, log useful context, protect secrets, and keep responsibilities separated. Reliability is a set of design choices rather than one framework feature.`,
    steps: [`Read configuration from environment variables rather than hard-coding secrets.`, `Validate untrusted input at the system boundary.`, `Use specific exceptions and return safe, useful errors.`, `Log enough context to diagnose failures without exposing secrets.`, `Separate application rules from transport and persistence details.`],
    code: `import os

mode = os.getenv("APP_MODE", "development")

def require_name(value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError("name is required")
    return value.strip()

print(mode)
print(require_name("Aurora"))`,
    whatPythonDoes: `The program reads configuration from the environment and validates an input before using it. In a deployed service, logs and error handling should provide diagnostics without revealing credentials or sensitive values.`,
    exercise: { title: `50 · Apply the idea`, prompt: `Describe the configuration, validation, logging, and error-handling boundaries for a small service.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Reliable applications make configuration explicit, validate inputs, handle failures at boundaries, log useful context, protect secrets, and keep responsibilities separated. Reliability is a set of design choices rather than one framework feature.` },
    prediction: { question: `Where should production secrets normally be stored?`, options: [`In protected environment or secret-management configuration`, `Directly in source code`, `In a public README`, `Inside a log message`], correct: 0, explanation: `Secrets should be supplied through protected configuration or a dedicated secret manager.` },
    quiz: { question: `What should input validation do?`, options: [`Reject or normalise values that violate the expected contract`, `Trust every client value`, `Replace all errors with success`, `Disable authentication`], correct: 0, explanation: `Validation checks untrusted input against the application's requirements.` },
    examples: [{ title: `Core example`, code: `import os

mode = os.getenv("APP_MODE", "development")

def require_name(value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError("name is required")
    return value.strip()

print(mode)
print(require_name("Aurora"))`, explanation: `Reliable applications make configuration explicit, validate inputs, handle failures at boundaries, log useful context, protect secrets, and keep responsibilities separated. Reliability is a set of design choices rather than one framework feature.`, whatPythonDoes: `The program reads configuration from the environment and validates an input before using it. In a deployed service, logs and error handling should provide diagnostics without revealing credentials or sensitive values.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `What makes an application reliable beyond its happy path?`, code: `import os

mode = os.getenv("APP_MODE", "development")

def require_name(value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError("name is required")
    return value.strip()

print(mode)
print(require_name("Aurora"))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The program reads configuration from the environment and validates an input before using it. In a deployed service, logs and error handling should provide diagnostics without revealing credentials or sensitive values.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Describe the configuration, validation, logging, and error-handling boundaries for a small service.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `import os

mode = os.getenv("APP_MODE", "development")

def require_name(value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError("name is required")
    return value.strip()

print(mode)
print(require_name("Aurora"))`, points: 10 }],
    quizzes: [{ question: `What should input validation do?`, options: [`Reject or normalise values that violate the expected contract`, `Trust every client value`, `Replace all errors with success`, `Disable authentication`], correct: 0, explanation: `Validation checks untrusted input against the application's requirements.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  51: {
    question: `Why build a web application instead of only a script?`,
    why: `A web application gives many users a way to interact with the same Python-powered system through a browser.`,
    steps: [`Separate the request, application logic, data access, and response so each part has a clear responsibility.`],
    code: `# browser -> route -> Python logic -> response
print('Harbor web app')`,
    whatPythonDoes: `The browser is the interface; Python handles server-side behavior behind the interface.`,
    exercise: `If a button in the browser should create a record, what boundary receives that request?`,
    answer: `The web application's server-side route or handler.`,
    explanation: `Web applications connect user interaction to server-side logic.`,
    prediction: {

      question: `Before you run the example, predict: Why build a web application instead of only a script?`,

      options: [`The web application's server-side route or handler.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Web applications connect user interaction to server-side logic.`

    },

    quiz: {
      question: `Why build a web application instead of only a script?`,
      options: [`The web application's server-side route or handler.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Web applications connect user interaction to server-side logic.`
    }
  },
  52: {
    question: `Why use FastAPI for a Python API?`,
    why: `FastAPI combines Python typing, validation, and HTTP routing so many API concerns can be expressed close to the code.`,
    steps: [`Define a route, declare its input, return structured data, then observe validation when the input is wrong.`],
    code: `# from fastapi import FastAPI
# app = FastAPI()
# @app.get('/dock')
# def dock(): return {'status':'ready'}`,
    whatPythonDoes: `The framework turns Python declarations into request handling and validation behavior.`,
    exercise: `If an endpoint expects an integer ID and receives text, what should validation do before your business logic runs?`,
    answer: `Reject invalid input clearly.`,
    explanation: `FastAPI lets the interface contract live close to the implementation.`,
    prediction: {

      question: `Before you run the example, predict: Why use FastAPI for a Python API?`,

      options: [`Reject invalid input clearly.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `FastAPI lets the interface contract live close to the implementation.`

    },

    quiz: {
      question: `Why use FastAPI for a Python API?`,
      options: [`Reject invalid input clearly.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `FastAPI lets the interface contract live close to the implementation.`
    }
  },
  53: {
    question: `Why automate repetitive computer work with Python?`,
    why: `If the steps are predictable, a program can perform them consistently and leave people to handle exceptions and decisions.`,
    steps: [`Identify the repeated input, action, and output; write the smallest script that performs the action; then add safety checks.`],
    code: `from pathlib import Path
for path in Path('.').glob('*.txt'):
    print(path.name)`,
    whatPythonDoes: `Automation turns a repeated procedure into a reusable instruction.`,
    exercise: `If you rename 500 files using the same rule, what should you automate and what should you verify first?`,
    answer: `Automate the repeatable rename rule and verify a small sample first.`,
    explanation: `Good automation is repeatable and safe.`,
    prediction: {

      question: `Before you run the example, predict: Why automate repetitive computer work with Python?`,

      options: [`Automate the repeatable rename rule and verify a small sample first.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Good automation is repeatable and safe.`

    },

    quiz: {
      question: `Why automate repetitive computer work with Python?`,
      options: [`Automate the repeatable rename rule and verify a small sample first.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Good automation is repeatable and safe.`
    }
  },
  54: {
    question: `How does a machine-learning model learn from examples?`,
    why: `A supervised learning workflow uses features as inputs and a target as the outcome to predict. A model is fitted on training data, evaluated on held-out data, and judged with metrics appropriate to the task. Preprocessing must avoid leaking information from the test set.`,
    steps: [`Identify the prediction target and available features.`, `Separate training and test data before fitting preprocessing steps.`, `Fit a baseline model on the training data.`, `Generate predictions for held-out examples.`, `Choose regression or classification metrics that match the target.`, `Compare against a simple baseline and inspect errors.`],
    code: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

X = [[20, 2], [35, 5], [50, 8], [25, 3], [60, 9], [40, 6]]
y = [0, 0, 1, 0, 1, 1]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=7, stratify=y
)
model = LogisticRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
print(accuracy_score(y_test, predictions))`,
    whatPythonDoes: `The model estimates parameters from the training examples, then predicts labels for the held-out examples. The metric compares those predictions with the known test labels; with a tiny dataset, the score is highly uncertain.`,
    exercise: { title: `54 · Apply the idea`, prompt: `Identify features and target in a small classification dataset, then describe how you would split and evaluate it without leaking test information.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `A supervised learning workflow uses features as inputs and a target as the outcome to predict. A model is fitted on training data, evaluated on held-out data, and judged with metrics appropriate to the task. Preprocessing must avoid leaking information from the test set.` },
    prediction: { question: `What is the target in supervised learning?`, options: [`The outcome the model is trained to predict`, `A column used only for display`, `The train/test split ratio`, `The model's source code`], correct: 0, explanation: `The target is the label or numeric outcome the supervised model learns to predict.` },
    quiz: { question: `Why keep a test set separate from model fitting?`, options: [`To estimate performance on unseen examples`, `To increase the number of training rows`, `To guarantee perfect accuracy`, `To avoid choosing metrics`], correct: 0, explanation: `A held-out test set gives a less biased estimate of generalisation than evaluating on training data.` },
    examples: [{ title: `Core example`, code: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

X = [[20, 2], [35, 5], [50, 8], [25, 3], [60, 9], [40, 6]]
y = [0, 0, 1, 0, 1, 1]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=7, stratify=y
)
model = LogisticRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
print(accuracy_score(y_test, predictions))`, explanation: `A supervised learning workflow uses features as inputs and a target as the outcome to predict. A model is fitted on training data, evaluated on held-out data, and judged with metrics appropriate to the task. Preprocessing must avoid leaking information from the test set.`, whatPythonDoes: `The model estimates parameters from the training examples, then predicts labels for the held-out examples. The metric compares those predictions with the known test labels; with a tiny dataset, the score is highly uncertain.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How does a machine-learning model learn from examples?`, code: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

X = [[20, 2], [35, 5], [50, 8], [25, 3], [60, 9], [40, 6]]
y = [0, 0, 1, 0, 1, 1]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=7, stratify=y
)
model = LogisticRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
print(accuracy_score(y_test, predictions))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The model estimates parameters from the training examples, then predicts labels for the held-out examples. The metric compares those predictions with the known test labels; with a tiny dataset, the score is highly uncertain.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Identify features and target in a small classification dataset, then describe how you would split and evaluate it without leaking test information.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

X = [[20, 2], [35, 5], [50, 8], [25, 3], [60, 9], [40, 6]]
y = [0, 0, 1, 0, 1, 1]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=7, stratify=y
)
model = LogisticRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
print(accuracy_score(y_test, predictions))`, points: 10 }],
    quizzes: [{ question: `Why keep a test set separate from model fitting?`, options: [`To estimate performance on unseen examples`, `To increase the number of training rows`, `To guarantee perfect accuracy`, `To avoid choosing metrics`], correct: 0, explanation: `A held-out test set gives a less biased estimate of generalisation than evaluating on training data.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  55: {
    question: `How do you compare models without trusting one score blindly?`,
    why: `Model evaluation needs a validation strategy and metrics suited to the task. Accuracy can hide poor minority-class performance, while a confusion matrix, precision, recall, F1, ROC/AUC, and cross-validation reveal different aspects of model behaviour.`,
    steps: [`Choose metrics based on the cost of false positives and false negatives.`, `Use a confusion matrix to inspect class-specific outcomes.`, `Use cross-validation to assess stability across splits.`, `Compare simple baselines with more complex models.`, `Tune on validation data and reserve test data for final evaluation.`],
    code: `from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score

actual = [0, 0, 0, 1, 1, 1]
predicted = [0, 0, 1, 1, 0, 1]
print(confusion_matrix(actual, predicted))
print(precision_score(actual, predicted))
print(recall_score(actual, predicted))
print(f1_score(actual, predicted))`,
    whatPythonDoes: `The confusion matrix counts correct and incorrect predictions by class. Precision measures how many predicted positives were correct; recall measures how many actual positives were found; F1 balances the two.`,
    exercise: { title: `55 · Apply the idea`, prompt: `For an imbalanced classification problem, explain why accuracy alone may be misleading and select two additional metrics with reasons.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Model evaluation needs a validation strategy and metrics suited to the task. Accuracy can hide poor minority-class performance, while a confusion matrix, precision, recall, F1, ROC/AUC, and cross-validation reveal different aspects of model behaviour.` },
    prediction: { question: `What does recall measure for the positive class?`, options: [`The fraction of actual positives correctly found`, `The fraction of predicted positives that are correct`, `The total number of features`, `The average training loss`], correct: 0, explanation: `Recall is true positives divided by all actual positives.` },
    quiz: { question: `Why use cross-validation?`, options: [`To assess model performance across multiple data splits`, `To train on the test set repeatedly`, `To remove the target column`, `To guarantee the best possible model`], correct: 0, explanation: `Cross-validation provides a more stable view of performance across folds.` },
    examples: [{ title: `Core example`, code: `from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score

actual = [0, 0, 0, 1, 1, 1]
predicted = [0, 0, 1, 1, 0, 1]
print(confusion_matrix(actual, predicted))
print(precision_score(actual, predicted))
print(recall_score(actual, predicted))
print(f1_score(actual, predicted))`, explanation: `Model evaluation needs a validation strategy and metrics suited to the task. Accuracy can hide poor minority-class performance, while a confusion matrix, precision, recall, F1, ROC/AUC, and cross-validation reveal different aspects of model behaviour.`, whatPythonDoes: `The confusion matrix counts correct and incorrect predictions by class. Precision measures how many predicted positives were correct; recall measures how many actual positives were found; F1 balances the two.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How do you compare models without trusting one score blindly?`, code: `from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score

actual = [0, 0, 0, 1, 1, 1]
predicted = [0, 0, 1, 1, 0, 1]
print(confusion_matrix(actual, predicted))
print(precision_score(actual, predicted))
print(recall_score(actual, predicted))
print(f1_score(actual, predicted))`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The confusion matrix counts correct and incorrect predictions by class. Precision measures how many predicted positives were correct; recall measures how many actual positives were found; F1 balances the two.` }],
    exercises: [{ title: `Apply the concept`, prompt: `For an imbalanced classification problem, explain why accuracy alone may be misleading and select two additional metrics with reasons.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score

actual = [0, 0, 0, 1, 1, 1]
predicted = [0, 0, 1, 1, 0, 1]
print(confusion_matrix(actual, predicted))
print(precision_score(actual, predicted))
print(recall_score(actual, predicted))
print(f1_score(actual, predicted))`, points: 10 }],
    quizzes: [{ question: `Why use cross-validation?`, options: [`To assess model performance across multiple data splits`, `To train on the test set repeatedly`, `To remove the target column`, `To guarantee the best possible model`], correct: 0, explanation: `Cross-validation provides a more stable view of performance across folds.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  56: {
    question: `How do you package Python code so it can be installed and released?`,
    why: `A Python project needs metadata, a predictable package layout, declared dependencies, and a build configuration. pyproject.toml is the modern standard location for project and tool configuration, while builds create distributable artifacts.`,
    steps: [`Organise importable code into a package.`, `Declare project metadata and dependencies in pyproject.toml.`, `Define command-line entry points when the project exposes a CLI.`, `Build a source distribution and wheel.`, `Test installation and release artifacts in a clean environment.`],
    code: `project_metadata = {
    "name": "harbor-tools",
    "version": "0.1.0",
    "dependencies": ["requests>=2.31"],
    "entry_point": "harbor_tools.cli:main",
}

print(project_metadata["name"])
print(project_metadata["version"])`,
    whatPythonDoes: `Build tools read project metadata and dependency declarations to create installable artifacts. The script entry point exposes a Python function as a command-line program after installation.`,
    exercise: { title: `56 · Apply the idea`, prompt: `Outline the package layout and pyproject.toml metadata for a small reusable Python CLI, including one entry point.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `A Python project needs metadata, a predictable package layout, declared dependencies, and a build configuration. pyproject.toml is the modern standard location for project and tool configuration, while builds create distributable artifacts.` },
    prediction: { question: `Where is modern Python project metadata commonly declared?`, options: [`pyproject.toml`, `README only`, `requirements output only`, `A Python comment`], correct: 0, explanation: `pyproject.toml is the standard project configuration and metadata file.` },
    quiz: { question: `Why test a wheel in a clean environment?`, options: [`To verify the built artifact installs and runs independently`, `To avoid declaring dependencies`, `To change the source code automatically`, `To skip versioning`], correct: 0, explanation: `Testing the built artifact catches packaging issues that source-tree tests may miss.` },
    examples: [{ title: `Core example`, code: `# Example pyproject.toml fragment
[project]
name = "harbor-tools"
version = "0.1.0"
dependencies = ["requests>=2.31"]

[project.scripts]
harbor-check = "harbor_tools.cli:main"`, explanation: `A Python project needs metadata, a predictable package layout, declared dependencies, and a build configuration. pyproject.toml is the modern standard location for project and tool configuration, while builds create distributable artifacts.`, whatPythonDoes: `Build tools read project metadata and dependency declarations to create installable artifacts. The script entry point exposes a Python function as a command-line program after installation.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How do you package Python code so it can be installed and released?`, code: `# Example pyproject.toml fragment
[project]
name = "harbor-tools"
version = "0.1.0"
dependencies = ["requests>=2.31"]

[project.scripts]
harbor-check = "harbor_tools.cli:main"`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `Build tools read project metadata and dependency declarations to create installable artifacts. The script entry point exposes a Python function as a command-line program after installation.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Outline the package layout and pyproject.toml metadata for a small reusable Python CLI, including one entry point.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `# Example pyproject.toml fragment
[project]
name = "harbor-tools"
version = "0.1.0"
dependencies = ["requests>=2.31"]

[project.scripts]
harbor-check = "harbor_tools.cli:main"`, points: 10 }],
    quizzes: [{ question: `Why test a wheel in a clean environment?`, options: [`To verify the built artifact installs and runs independently`, `To avoid declaring dependencies`, `To change the source code automatically`, `To skip versioning`], correct: 0, explanation: `Testing the built artifact catches packaging issues that source-tree tests may miss.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  57: {
    question: `Why validate and protect an API?`,
    why: `An API receives data from outside your program, so trust must stop at the boundary.`,
    steps: [`Validate shape and values, authenticate users where required, authorize actions, and avoid exposing secrets.`],
    code: `# Never hard-code API secrets
# Validate incoming data before using it`,
    whatPythonDoes: `Validation answers 'is this input acceptable?' while authorization answers 'is this user allowed to do this?'`,
    exercise: `A logged-in user asks to delete another user's data. Is authentication alone enough?`,
    answer: `No; authorization must also allow the action.`,
    explanation: `Security begins at every trust boundary.`,
    prediction: {

      question: `Before you run the example, predict: Why validate and protect an API?`,

      options: [`No; authorization must also allow the action.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Security begins at every trust boundary.`

    },

    quiz: {
      question: `Why validate and protect an API?`,
      options: [`No; authorization must also allow the action.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Security begins at every trust boundary.`
    }
  },
  58: {
    question: `How do you turn a requirement into a maintainable system plan?`,
    why: `Architecture begins with the problem and its constraints, not with a favourite framework. Define responsibilities, data flow, interfaces, persistence, failure modes, tests, and milestones before implementation. A capstone plan should make the work demonstrable and reviewable.`,
    steps: [`Write the user problem and success criteria in plain language.`, `Identify core entities, data flows, and external dependencies.`, `Divide the system into modules with clear responsibilities.`, `Define interfaces and error boundaries between modules.`, `Plan tests, deployment needs, risks, and milestones.`, `Build the smallest end-to-end slice before expanding scope.`],
    code: `# Example module boundary sketch
# domain.py: core entities and rules
# repository.py: persistence operations
# service.py: application workflows
# api.py: HTTP request and response handling

class VesselService:
    def __init__(self, repository):
        self.repository = repository

    def register(self, name):
        if not name.strip():
            raise ValueError("name is required")
        return self.repository.save({"name": name.strip()})`,
    whatPythonDoes: `The service coordinates an application rule while delegating persistence to a repository. The boundary makes the rule testable without requiring the API layer to know database details.`,
    exercise: { title: `58 · Apply the idea`, prompt: `Create a one-page architecture plan for a small application, naming its modules, responsibilities, data flow, and first end-to-end milestone.`, answer: `A correct solution should demonstrate the stated concept and explain the relevant behaviour.`, explanation: `Architecture begins with the problem and its constraints, not with a favourite framework. Define responsibilities, data flow, interfaces, persistence, failure modes, tests, and milestones before implementation. A capstone plan should make the work demonstrable and reviewable.` },
    prediction: { question: `What should guide the architecture of a system?`, options: [`Requirements, constraints, and clear responsibilities`, `The largest possible number of modules`, `A framework chosen before understanding the problem`, `The colour of the user interface`], correct: 0, explanation: `Architecture should respond to the system's requirements and constraints.` },
    quiz: { question: `Why build a smallest end-to-end slice early?`, options: [`It validates the main integration path before scope expands`, `It removes the need for tests`, `It guarantees no deployment issues`, `It avoids talking to users`], correct: 0, explanation: `A vertical slice tests the most important boundaries and assumptions early.` },
    examples: [{ title: `Core example`, code: `# Example module boundary sketch
# domain.py: core entities and rules
# repository.py: persistence operations
# service.py: application workflows
# api.py: HTTP request and response handling

class VesselService:
    def __init__(self, repository):
        self.repository = repository

    def register(self, name):
        if not name.strip():
            raise ValueError("name is required")
        return self.repository.save({"name": name.strip()})`, explanation: `Architecture begins with the problem and its constraints, not with a favourite framework. Define responsibilities, data flow, interfaces, persistence, failure modes, tests, and milestones before implementation. A capstone plan should make the work demonstrable and reviewable.`, whatPythonDoes: `The service coordinates an application rule while delegating persistence to a repository. The boundary makes the rule testable without requiring the API layer to know database details.`, tryIt: `Change one input or value, predict the result, and run the example.` }],
    playgrounds: [{ title: `Experiment`, goal: `How do you turn a requirement into a maintainable system plan?`, code: `# Example module boundary sketch
# domain.py: core entities and rules
# repository.py: persistence operations
# service.py: application workflows
# api.py: HTTP request and response handling

class VesselService:
    def __init__(self, repository):
        self.repository = repository

    def register(self, name):
        if not name.strip():
            raise ValueError("name is required")
        return self.repository.save({"name": name.strip()})`, predict: `Predict the result before running the code.`, change: `Change one value or condition and run it again.`, notice: `The service coordinates an application rule while delegating persistence to a repository. The boundary makes the rule testable without requiring the API layer to know database details.` }],
    exercises: [{ title: `Apply the concept`, prompt: `Create a one-page architecture plan for a small application, naming its modules, responsibilities, data flow, and first end-to-end milestone.`, hint: `Start with the smallest example and change one thing at a time.`, expected: `A working example with an explanation of its behaviour.`, starterCode: `# Example module boundary sketch
# domain.py: core entities and rules
# repository.py: persistence operations
# service.py: application workflows
# api.py: HTTP request and response handling

class VesselService:
    def __init__(self, repository):
        self.repository = repository

    def register(self, name):
        if not name.strip():
            raise ValueError("name is required")
        return self.repository.save({"name": name.strip()})`, points: 10 }],
    quizzes: [{ question: `Why build a smallest end-to-end slice early?`, options: [`It validates the main integration path before scope expands`, `It removes the need for tests`, `It guarantees no deployment issues`, `It avoids talking to users`], correct: 0, explanation: `A vertical slice tests the most important boundaries and assumptions early.` }],
    nextIdea: `Continue to the next lesson and connect this concept to the next stage of the Python workflow.`
  },
  59: {
    question: `Why monitor a system after it works?`,
    why: `A running service can fail, slow down, or return incorrect results after deployment. You need evidence to know what is happening.`,
    steps: [`Track health, errors, latency, and important events; then use those signals to investigate changes.`],
    code: `# /health -> service status
print('monitoring matters')`,
    whatPythonDoes: `Operations turns a deployed application into a system you can observe and maintain.`,
    exercise: `A service is technically running but every request takes five seconds. Is uptime alone enough?`,
    answer: `No; latency and user-facing behavior matter too.`,
    explanation: `Reliability requires observation, not just deployment.`,
    prediction: {

      question: `Before you run the example, predict: Why monitor a system after it works?`,

      options: [`No; latency and user-facing behavior matter too.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `Reliability requires observation, not just deployment.`

    },

    quiz: {
      question: `Why monitor a system after it works?`,
      options: [`No; latency and user-facing behavior matter too.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `Reliability requires observation, not just deployment.`
    }
  },
  60: {
    question: `Why finish with a capstone instead of another tutorial?`,
    why: `A real project forces you to decide what matters, connect multiple concepts, handle failure, and explain your design.`,
    steps: [`Define the smallest useful Harbor product, design its data, implement the core path, test it, then improve it based on evidence.`],
    code: `project = {'name':'Harbor Master','status':'building'}
print(project)`,
    whatPythonDoes: `The capstone is where syntax becomes engineering judgment: choosing boundaries, trade-offs, tests, and a usable result.`,
    exercise: `You have ten possible features and one weekend. What should decide the first feature?`,
    answer: `The smallest useful outcome and the problem it solves.`,
    explanation: `The final skill is not memorizing Python; it is using Python to build something deliberately.`,
    prediction: {

      question: `Before you run the example, predict: Why finish with a capstone instead of another tutorial?`,

      options: [`The smallest useful outcome and the problem it solves.`, `Ignore the values and copy the example`, `Change unrelated code first`],

      correct: 0,

      explanation: `The final skill is not memorizing Python; it is using Python to build something deliberately.`

    },

    quiz: {
      question: `Why finish with a capstone instead of another tutorial?`,
      options: [`The smallest useful outcome and the problem it solves.`, `Ignore the values and copy the example`, `Change unrelated code first`],
      correct: 0,
      explanation: `The final skill is not memorizing Python; it is using Python to build something deliberately.`
    }
  }
}

/** Ensure every lesson has usable material in each learning tab. */
const completeTeachingGuide = (guide: TeachingGuide): TeachingGuide => {
  const exercisePrompt =
    typeof guide.exercise === 'string' ? guide.exercise : guide.exercise.prompt

  const exerciseAnswer =
    typeof guide.exercise === 'string'
      ? guide.answer ?? 'A correct solution should demonstrate the lesson concept.'
      : guide.exercise.answer

  return {
    ...guide,
    examples: guide.examples ?? [
      {
        title: 'Walk through the example',
        code: guide.code,
        explanation: guide.why,
        whatPythonDoes: guide.whatPythonDoes,
        tryIt: 'Change one value or input, predict the result, and run the example again.',
      },
    ],
    playgrounds: guide.playgrounds ?? [
      {
        title: 'Experiment with the concept',
        goal: guide.question,
        code: guide.code,
        predict: guide.prediction.question,
        change: 'Change one value or operation. Predict how the result will change before running it.',
        notice: guide.whatPythonDoes,
      },
    ],
    exercises: guide.exercises ?? [
      {
        title: 'Apply the lesson',
        prompt: exercisePrompt,
        hint: guide.why,
        expected: exerciseAnswer,
        starterCode: guide.code,
        points: 10,
      },
    ],
    quizzes: guide.quizzes ?? [guide.quiz],
  }
}


/**
 * Deep beginner teaching layer for lessons 2–60.
 * Each section is derived from that lesson's own question, rationale, steps,
 * example code, exercise, answer, and explanation. The original curriculum
 * entries remain the source of truth and are never replaced.
 */
/** Authored, topic-specific teaching profiles for every lesson after First Contact. */
const topicProfiles: Record<number, { concept: string; analogy: string; terms: string; code: string; explanation: string; mistake: string; challenge: string }> = {
  2: { concept: "A variable is a name bound to an object; assignment does not create a labelled box but makes a name refer to a value.", analogy: "Think of a name tag attached to a piece of information. You can move the tag to a different value without changing what the old value was.", terms: "name, object, type, assignment, rebinding", code: "crew_size = 4\ncrew_size = crew_size + 1\nprint(crew_size)\nprint(type(crew_size).__name__)", explanation: "The second assignment reads the old value, adds one, then binds crew_size to the new integer 5.", mistake: "Using = as if it means mathematical equality. In Python it assigns the right-hand result to the name on the left.", challenge: "Create names for a vessel, its capacity, and its current load. Reassign the load and calculate the remaining capacity." },
  3: { concept: "Python uses syntax rules to distinguish instructions, blocks, names, input, output and the absence of a value.", analogy: "Indentation is like the boundary of a paragraph: it tells Python which instructions belong together.", terms: "comment, indentation, keyword, identifier, input, None", code: "crew_name = input(\"Crew name: \")\nstatus = None\nif crew_name.strip():\n    status = \"registered\"\nprint(status)", explanation: "input() returns text. strip() removes surrounding whitespace. The if block runs only when the cleaned name is non-empty. None represents no assigned status.", mistake: "Indenting a block inconsistently or treating None as the text \"None\". They are different: None is a special Python object.", challenge: "Ask for a dock name, reject blank input, and print a clear message. Add a comment explaining the decision." },
  4: { concept: "An expression combines values and operators to produce a value; assignment stores that result under a name.", analogy: "Operators are the verbs of arithmetic and comparison: they tell Python what operation to perform on values.", terms: "operand, operator, expression, comparison, Boolean, precedence", code: "capacity = 12\noccupied = 7\navailable = capacity - occupied\nprint(available)\nprint(available > 0)", explanation: "Python calculates 12 - 7 first, binds 5 to available, then evaluates whether 5 is greater than zero, producing True.", mistake: "Confusing = assignment with == comparison, or assuming operations always run left to right.", challenge: "Calculate a booking total, compare it with a budget, and explain the order in which Python evaluates each expression." },
  5: { concept: "A string is an ordered, immutable sequence of Unicode characters. Indexing selects one position; slicing selects a range.", analogy: "Text behaves like a row of numbered character positions. Slicing takes a section without changing the original string.", terms: "string, index, slice, immutable, escape sequence, f-string", code: "name = \"Harbor\"\nprint(name[0])\nprint(name[-1])\nprint(name[1:4])\nprint(f\"Welcome to {name}\")", explanation: "Indexes start at zero. Negative indexes count from the end. The slice includes its start and stops before its end.", mistake: "Expecting name[1:4] to include position 4, or trying to change one character in place. Strings are immutable.", challenge: "Format a vessel report using a name, extract its first and last character, and handle an empty name safely." },
  6: { concept: "A list is an ordered, mutable collection. It keeps items together and supports indexing, slicing, iteration and updates.", analogy: "A list is like a checklist whose rows can be added, removed or edited while the checklist remains one collection.", terms: "list, element, index, append, mutation, alias, copy", code: "tasks = [\"inspect\", \"launch\"]\ntasks.append(\"report\")\nprint(tasks[0])\nprint(len(tasks))", explanation: "append adds one item to the end. Index 0 retrieves the first item. len reports how many items are present.", mistake: "Using an index that does not exist, or assuming b = a creates an independent copy. Both names can refer to the same list.", challenge: "Build a dock task list, update it, remove a completed task, and demonstrate the difference between an alias and a copy." },
  7: { concept: "A tuple is an ordered collection whose element references cannot be reassigned by index. It is suited to fixed records whose positions have stable meanings.", analogy: "A tuple is like a printed boarding pass or coordinate pair: its fields belong together, and each position has a defined meaning.", terms: "tuple, immutable, packing, unpacking, singleton tuple, index, slice, count(), index(), hashable", code: "vessel = (\"Aurora\", 4, True)\nname, berth, active = vessel\nprint(name)\nprint(berth)\nprint(active)\nprint((\"North\",))", explanation: "The tuple stores three ordered values. Unpacking assigns them to three names in the same order. The trailing comma creates a one-element tuple.", mistake: "Writing (\"North\") and expecting a tuple, or trying vessel[1] = 5. Parentheses do not create a tuple without a comma in the one-item case, and tuple positions cannot be reassigned.", challenge: "Represent a vessel record and a coordinate as tuples, unpack them, inspect them with indexes and count(), then explain when a list would be a better choice." },
  8: { concept: "A set stores distinct hashable elements and is useful for membership tests and mathematical set operations.", analogy: "A set is like a guest list where a person appears once, even if their name is submitted repeatedly.", terms: "set, uniqueness, hashable, membership, union, intersection, difference", code: "north = {\"Mira\", \"Dev\", \"Mira\"}\nsouth = {\"Dev\", \"Asha\"}\nprint(north)\nprint(north & south)\nprint(north | south)", explanation: "The duplicate Mira is stored once. & finds shared members; | combines all distinct members.", mistake: "Expecting a set to preserve a meaningful display order, or trying to add a mutable list as an element.", challenge: "Compare crew assigned to two docks. Find shared names, all names, and names unique to the north dock." },
  9: { concept: "A dictionary maps unique hashable keys to values, making structured data retrievable by meaning rather than position.", analogy: "A dictionary is like a labelled form: look up the value using its field name instead of remembering that it was the second item.", terms: "dictionary, key, value, lookup, get, nested mapping", code: "vessel = {\"name\": \"Aurora\", \"status\": \"ready\", \"crew\": {\"count\": 4}}\nprint(vessel[\"status\"])\nprint(vessel[\"crew\"][\"count\"])\nvessel[\"status\"] = \"moving\"", explanation: "Each key identifies its associated value. A nested dictionary is simply a dictionary stored as another value.", mistake: "Using a missing key with square brackets without handling KeyError, or confusing a key with its value.", challenge: "Create a nested vessel record, safely look up an optional radio channel with get(), update status, and loop over key/value pairs." },
  10: { concept: "A conditional chooses which indented block runs based on a Boolean condition.", analogy: "An if statement is a decision gate: Python checks a condition and follows the matching path.", terms: "condition, Boolean, branch, truthiness, elif, match", code: "load = 18\nif load > 20:\n    print(\"Over capacity\")\nelif load == 20:\n    print(\"At capacity\")\nelse:\n    print(\"Within capacity\")", explanation: "Python checks conditions from top to bottom and executes the first matching branch. The remaining branches are skipped.", mistake: "Using separate if statements when only one branch should run, or comparing values with = instead of ==.", challenge: "Write a three-level warning system for a load sensor. Include exact boundary values and test them." },
  11: { concept: "A loop repeats a block. for loops visit items from an iterable; while loops repeat while a condition remains true.", analogy: "A loop is a repeatable instruction card. Python takes the next item or checks the condition, performs the work, then decides whether to continue.", terms: "iteration, iterable, iterator, range, break, continue", code: "docks = [\"A\", \"B\", \"C\"]\nfor dock in docks:\n    print(f\"Checking {dock}\")\nfor number in range(1, 4):\n    print(number)", explanation: "The first loop visits each dock. range(1, 4) produces 1, 2 and 3; the stop value 4 is excluded.", mistake: "Creating a while loop whose condition never becomes false, causing an infinite loop.", challenge: "Process a list of dock names, count successful checks, skip one inactive dock with continue, and stop after a critical fault." },
  12: { concept: "A function packages reusable instructions behind a name and can receive inputs and return a result.", analogy: "A function is like a small machine: provide ingredients (arguments), let it perform its steps, and receive a result.", terms: "function, parameter, argument, return, default, scope", code: "def remaining(capacity, used=0):\n    return capacity - used\n\nprint(remaining(12, 7))\nprint(remaining(20))", explanation: "The function definition stores the recipe. Each call supplies arguments; return sends a value back to the caller.", mistake: "Printing inside a function when the caller needs a returned value for later calculations. print displays; return hands a value back.", challenge: "Write a function that calculates available seats, validate its inputs, and call it with positional and default arguments." },
  13: { concept: "*args and **kwargs collect extra arguments; unpacking spreads collections; recursion calls a function again; closures retain surrounding state.", analogy: "A flexible function can accept a bundle of unnamed values or labelled options. Recursion is a set of smaller copies of the same problem.", terms: "*args, **kwargs, unpacking, recursion, base case, closure", code: "def describe(*args, **kwargs):\n    print(args)\n    print(kwargs)\n\ndescribe(\"Aurora\", ready=True, crew=4)", explanation: "Extra positional values become a tuple; extra keyword values become a dictionary. The function receives both collections.", mistake: "Writing recursion without a base case, which causes calls to continue until Python raises RecursionError.", challenge: "Write a recursive countdown with a base case, then create a function that accepts flexible crew details and explain the collected tuple and dictionary." },
  14: { concept: "Functions are first-class values: they can be assigned, passed as arguments and returned. Higher-order functions apply behaviour to data.", analogy: "Instead of hard-coding the action, pass the action itself into a function—like choosing which inspection rule to apply.", terms: "first-class function, higher-order function, lambda, callback, map, filter, reduce", code: "def apply_twice(fn, value):\n    return fn(fn(value))\n\nadd_one = lambda number: number + 1\nprint(apply_twice(add_one, 5))", explanation: "The function object add_one is passed as an argument. apply_twice calls it two times, producing 7.", mistake: "Using lambda for a long multi-step operation that would be clearer as a named def.", challenge: "Pass a validation function into a reusable filter, compare a lambda with a named function, and explain when clarity matters more than compactness." },
  15: { concept: "A module is a Python file whose names can be imported; packages organise related modules into a namespace.", analogy: "Modules are labelled toolboxes. Import only the tools your program needs instead of keeping every tool in one giant file.", terms: "module, import, package, namespace, __name__, entry point", code: "from pathlib import Path\n\nprint(Path(\"notes.txt\").suffix)\nprint(Path(\"notes.txt\").name)", explanation: "Import makes the Path name available. Calling Path constructs a path object; its properties expose parts of the path.", mistake: "Naming your own file json.py or random.py and accidentally shadowing the standard library module.", challenge: "Split a small Harbor utility into a module and a main script. Explain import paths and why module names should not shadow standard modules." },
  16: { concept: "A virtual environment isolates an interpreter and installed dependencies for one project; package tools install and describe those dependencies.", analogy: "A virtual environment is a separate workshop with its own tools, so one project can use a package version without changing another project.", terms: "interpreter, virtual environment, pip, dependency, requirements, pyproject.toml", code: "python -m venv .venv\n# activate the environment for your operating system\npython -m pip install requests\npython -m pip freeze", explanation: "Creating the environment gives the project an isolated package location. pip installs into the active interpreter environment.", mistake: "Installing packages with a different Python executable than the one used to run the project.", challenge: "Write setup instructions for a fresh project, pin a dependency appropriately, and explain how you would reproduce the environment on another machine." },
  17: { concept: "An exception is a runtime event represented by an exception object; a traceback shows the path of calls leading to the failure.", analogy: "An error message is a clue from Python. Read the final exception type and message, then follow the traceback to the relevant line.", terms: "exception, traceback, SyntaxError, NameError, TypeError, ValueError", code: "value = \"42\"\nprint(value + 1)", explanation: "Python raises TypeError because + cannot combine a string and an integer in this context. The traceback identifies the failing expression.", mistake: "Changing random lines without first reproducing the error and identifying the failing operation.", challenge: "Diagnose one NameError, one TypeError and one ValueError. For each, identify the cause, repair it, and explain why the repair works." },
  18: { concept: "try/except handles selected exceptions; else runs when no exception occurs; finally runs during cleanup; raise signals an error deliberately.", analogy: "Exception handling is a safety net around an operation that can fail, with a planned response rather than a crash or silent wrong result.", terms: "try, except, else, finally, raise, custom exception", code: "def parse_crew_count(raw):\n    try:\n        count = int(raw)\n    except ValueError:\n        return None\n    else:\n        return count\n\nprint(parse_crew_count(\"four\"))", explanation: "int(\"four\") raises ValueError, so Python jumps to except and returns None. The else block only runs after successful conversion.", mistake: "Catching every exception with a bare except and hiding programming errors that should be fixed.", challenge: "Build a safe input parser that distinguishes invalid text from a valid zero, and create a custom exception for a domain rule." },
  19: { concept: "Files persist information beyond a program run. Paths identify locations; encodings define how text becomes bytes and back.", analogy: "A variable is temporary desk space; a file is a notebook you can close and reopen tomorrow.", terms: "path, file handle, mode, encoding, pathlib, context manager", code: "from pathlib import Path\n\npath = Path(\"harbor_note.txt\")\npath.write_text(\"Dock ready\", encoding=\"utf-8\")\ntext = path.read_text(encoding=\"utf-8\")\nprint(text)", explanation: "Path methods write and read text. UTF-8 specifies how characters are encoded. The file contents remain after the program ends.", mistake: "Opening a file in write mode when you meant to append; write mode replaces existing content.", challenge: "Create a report file, append a second line, read it back, and handle a missing file without crashing." },
  20: { concept: "Serialization converts structured values into a format that can be stored or exchanged; parsing reconstructs values from that format.", analogy: "Serialization is packing a structured object into a portable message; parsing unpacks that message on the other side.", terms: "JSON, serialization, parsing, ISO 8601, date, datetime", code: "import json\nfrom datetime import date\n\nrecord = {\"dock\": \"North\", \"open\": True, \"crew\": [\"Mira\", \"Dev\"]}\nencoded = json.dumps(record)\nrestored = json.loads(encoded)\nprint(restored[\"crew\"][0])\nprint(date(2026, 11, 21).isoformat())", explanation: "dumps converts a supported Python structure to JSON text; loads parses JSON text into Python objects. isoformat gives a standard date string.", mistake: "Trying to serialize a date object directly with the default JSON encoder, or confusing JSON text with a Python dictionary.", challenge: "Save a nested record as JSON, load it again, validate required fields, and represent a date in ISO format." },
  21: { concept: "A class defines a kind of object; an instance stores its own state, and methods describe behaviour associated with that state.", analogy: "A class is a blueprint for creating many similar objects. Each vessel instance has its own name, while all instances can use the same report method.", terms: "class, object, instance, attribute, method, self, __init__", code: "class Vessel:\n    def __init__(self, name):\n        self.name = name\n    def report(self):\n        return f\"{self.name} ready\"\n\nvessel = Vessel(\"Aurora\")\nprint(vessel.report())", explanation: "Calling Vessel creates an instance. Python passes that instance as self when report is called through the object.", mistake: "Forgetting self in an instance method or confusing the class with one object created from it.", challenge: "Create two vessel instances with different names and prove that their attributes are independent." },
  22: { concept: "Properties control attribute access, encapsulation protects invariants, class methods operate on the class, static methods are utility functions, and composition builds objects from collaborators.", analogy: "A well-designed object is like a secure control panel: callers use a simple interface while the object checks whether a requested change is valid.", terms: "property, setter, encapsulation, classmethod, staticmethod, composition", code: "class Vessel:\n    def __init__(self, capacity):\n        self._capacity = capacity\n    @property\n    def capacity(self):\n        return self._capacity\n    @capacity.setter\n    def capacity(self, value):\n        if value < 0:\n            raise ValueError(\"capacity cannot be negative\")\n        self._capacity = value", explanation: "Reading vessel.capacity calls the getter. Assigning vessel.capacity calls the setter, which rejects a negative value before changing state.", mistake: "Assuming a leading underscore makes an attribute truly private. It is a convention; the property provides the public validation boundary.", challenge: "Add a property that protects a vessel invariant, then compose a Vessel with an Engine object rather than inheriting from Engine." },
  23: { concept: "Inheritance models an is-a relationship; polymorphism lets different objects respond to the same operation; abstract interfaces define required behaviour.", analogy: "Different devices can share the same control button while performing their own action when it is pressed.", terms: "inheritance, subclass, override, polymorphism, abstract base class, composition", code: "class EmailNotice:\n    def send(self, message):\n        return f\"Email: {message}\"\n\nclass ConsoleNotice:\n    def send(self, message):\n        return f\"Console: {message}\"\n\nfor channel in [EmailNotice(), ConsoleNotice()]:\n    print(channel.send(\"Dock ready\"))", explanation: "The loop calls the same method on different objects. Each class supplies its own implementation; the caller does not need an if statement for each type.", mistake: "Using inheritance only to reuse code when the relationship is not genuinely “is a”. Composition may be simpler.", challenge: "Add a third notification channel and make it work in the same loop without changing the loop itself." },
  24: { concept: "Python protocols let objects participate in operations by implementing expected methods; iterables provide iterators, which produce values one at a time.", analogy: "A protocol is like agreeing on a plug shape: an object works with a feature when it provides the operations that feature expects.", terms: "dunder method, protocol, iterable, iterator, __iter__, __next__, StopIteration", code: "class Countdown:\n    def __init__(self, start):\n        self.current = start\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        value = self.current\n        self.current -= 1\n        return value\n\nprint(list(Countdown(3)))", explanation: "list requests an iterator, repeatedly calls next, and stops when StopIteration is raised.", mistake: "Forgetting to raise StopIteration when no values remain, which makes iteration never finish.", challenge: "Implement an iterable countdown and explain the difference between an iterable container and an iterator that tracks progress." },
  25: { concept: "A generator function uses yield to produce one value and pause; the next request resumes execution from that point.", analogy: "A generator is like a tap: it supplies one item when requested instead of filling a huge bucket before anyone can use it.", terms: "yield, generator, lazy evaluation, generator expression, consumption", code: "def high_loads(values):\n    for value in values:\n        if value > 10:\n            yield value\n\nloads = high_loads([4, 12, 8, 18])\nprint(next(loads))\nprint(list(loads))", explanation: "Calling high_loads returns a generator without running the full loop. next resumes it until the first yield; list consumes the remaining values.", mistake: "Expecting a generator to restart after it has been consumed. A generator normally remembers its current position and reaches exhaustion.", challenge: "Create a generator that yields only overdue tasks, consume it one item at a time, and compare its behaviour with a list comprehension." },
  26: { concept: "A context manager controls setup and cleanup around a block; with ensures the exit operation runs even when the block raises an exception.", analogy: "Borrowing a resource is like borrowing a room key: there must be a reliable hand-back step even if the meeting ends unexpectedly.", terms: "context manager, with, __enter__, __exit__, cleanup, resource", code: "from contextlib import contextmanager\n\n@contextmanager\ndef dock_session(name):\n    print(\"Opening\", name)\n    try:\n        yield name\n    finally:\n        print(\"Closing\", name)\n\nwith dock_session(\"North\") as dock:\n    print(\"Working at\", dock)", explanation: "The function before yield performs setup; the yielded value is assigned to dock; finally performs cleanup when the with block exits.", mistake: "Manually closing a resource only on the success path and forgetting the exception path.", challenge: "Create a context manager that announces setup and cleanup, then raise an exception inside the block and observe that cleanup still runs." },
  27: { concept: "A regular expression describes a text pattern; matching functions search, validate, capture or replace text that fits the pattern.", analogy: "A regex is a search stencil: it describes the shape of text you want to find, rather than listing every possible string.", terms: "regular expression, character class, quantifier, group, anchor, substitution", code: "import re\n\ncode = \"Dock 123 is active\"\nmatch = re.search(r\"Dock (\\d+)\", code)\nif match:\n    print(match.group(1))", explanation: "\\d matches a digit, + means one or more, and parentheses capture the digits so group(1) returns them.", mistake: "Using a pattern that matches only part of a value when full validation is required. Use fullmatch for whole-string validation.", challenge: "Extract a three-digit dock code, validate an entire code string, and replace repeated whitespace with one space." },
  28: { concept: "HTTP is a request/response protocol. Methods express intent; URLs identify resources; headers carry metadata; status codes summarize outcomes; bodies carry content.", analogy: "An HTTP exchange is like sending a form to a service and receiving a stamped reply: the method says what you want, the address says where, and the response reports what happened.", terms: "HTTP, request, response, method, header, status code, timeout", code: "import requests\n\nresponse = requests.get(\"https://example.com\", timeout=5)\nprint(response.status_code)\nprint(response.headers.get(\"content-type\"))", explanation: "get sends an HTTP GET request. The timeout bounds how long the client waits. The response exposes status and headers.", mistake: "Assuming a request always succeeds or waiting forever without a timeout. Network failures and non-success status codes must be handled.", challenge: "Design a safe GET request with a timeout, inspect the status code, handle a connection error, and explain why a 404 differs from a 500." },
  29: { concept: "A REST-style API exposes resources through predictable routes and HTTP methods, with schemas defining valid request and response shapes.", analogy: "An API is a service counter: routes identify the service, methods express the requested action, and schemas describe the form the service accepts.", terms: "resource, route, endpoint, schema, validation, status code, authentication", code: "routes = {\"GET /vessels\": \"list vessels\", \"GET /vessels/42\": \"retrieve one\", \"POST /vessels\": \"create one\"}\nfor route, purpose in routes.items():\n    print(route, \"->\", purpose)", explanation: "Each route describes a resource operation. A real framework maps these declarations to handlers and validates incoming data.", mistake: "Putting every action into a custom route name without consistent resource semantics, making APIs hard to predict.", challenge: "Design list, retrieve, create and update routes for dock records. Specify request fields, response shape and likely error statuses." },
  30: { concept: "A test checks whether observed behaviour matches an expected result; unit tests isolate small pieces and fixtures prepare repeatable test data.", analogy: "A test is a saved promise: whenever the code changes, run the promise again to check that the expected behaviour still holds.", terms: "assertion, unit test, fixture, test case, edge case, mock", code: "def remaining(capacity, used):\n    return capacity - used\n\nassert remaining(10, 3) == 7\nassert remaining(5, 5) == 0", explanation: "Each assert evaluates a condition. If it is false, Python raises AssertionError, making the failed expectation visible.", mistake: "Testing only the happy path and missing empty, boundary or invalid inputs.", challenge: "Write tests for normal, zero, boundary and invalid cases. Explain what each test protects against." },
  31: { concept: "Systematic debugging reproduces a failure, observes state, narrows the cause, tests a fix and prevents recurrence.", analogy: "Debugging is detective work: preserve the evidence, reproduce the problem, and change one suspected cause at a time.", terms: "reproduction, breakpoint, state, watch, logging, root cause", code: "record = {\"count\": 3}\nprint(\"DEBUG count:\", record.get(\"count\"))\nprint(record[\"count\"] + 1)", explanation: "The inspection reveals the current value before the operation. A debugger can pause at the same point and inspect local variables and the call stack.", mistake: "Fixing the visible symptom without finding the underlying cause, so the same bug appears elsewhere.", challenge: "Write a reproducible bug report, identify the failing assumption, add a regression test and explain the root cause." },
  32: { concept: "Type annotations communicate expected input and output shapes; static type checkers inspect them, but Python does not enforce them by default at runtime.", analogy: "A type hint is a label on a contract: it tells the next programmer what kind of information a function expects and promises to return.", terms: "annotation, type checker, generic, Optional, Protocol, static analysis", code: "def average(values: list[float]) -> float:\n    if not values:\n        raise ValueError(\"values cannot be empty\")\n    return sum(values) / len(values)\n\nprint(average([8.0, 10.0, 12.0]))", explanation: "The parameter annotation describes a list of floats; -> float describes the intended result. The empty case is handled explicitly.", mistake: "Believing annotations automatically reject the wrong type at runtime. Use validation when runtime guarantees are required.", challenge: "Annotate a function accepting optional input, define a reusable generic type or protocol, and explain which checks require a type checker." },
  33: { concept: "SQL describes relational data operations; the database engine filters, joins, sorts and aggregates rows near where the data is stored.", analogy: "Instead of carrying every record back to Python, ask the database a precise question and let it return only the needed result.", terms: "table, row, column, primary key, foreign key, SELECT, WHERE, JOIN", code: "SELECT name\nFROM vessels\nWHERE status = ?\nORDER BY name;", explanation: "SELECT chooses columns, FROM identifies the table, WHERE filters rows, and ORDER BY sorts the result. The ? placeholder is bound separately by a database driver.", mistake: "Building SQL by concatenating user input into the query string, which risks SQL injection.", challenge: "Write queries to filter, sort, join and aggregate vessel records. Explain how a parameter placeholder protects user-supplied values." },
  34: { concept: "SQLite is an embedded relational database stored in a local file or memory; Python manages connections and sends SQL statements.", analogy: "SQLite is a small self-contained filing system with tables and SQL, but no separate database server to administer.", terms: "SQLite, connection, cursor, schema, persistence, transaction", code: "import sqlite3\n\nwith sqlite3.connect(\"harbor.db\") as con:\n    con.execute(\"CREATE TABLE IF NOT EXISTS dock (name TEXT)\")\n    con.execute(\"INSERT INTO dock (name) VALUES (?)\", (\"North\",))\n    rows = con.execute(\"SELECT name FROM dock\").fetchall()\n    print(rows)", explanation: "connect opens the database. execute sends SQL with a bound parameter. The connection context commits on success and rolls back on an exception.", mistake: "Using string formatting to place values inside SQL instead of binding parameters separately.", challenge: "Create a table, insert multiple records safely, query them, update one and explain what persists after the program exits." },
  35: { concept: "MySQL is a server-based relational database. Applications connect through a driver, authenticate, execute parameterised SQL and manage transactions.", analogy: "Unlike an in-memory notebook, a server database is a shared service that multiple application instances can use under controlled permissions.", terms: "server database, driver, connection pool, transaction, commit, rollback", code: "query = \"SELECT name FROM vessels WHERE status = %s\"\nparams = (\"ready\",)\nprint(query)\nprint(params)", explanation: "The query contains a placeholder; the driver binds the parameter separately. Placeholder syntax depends on the MySQL driver.", mistake: "Assuming SQLite and MySQL use identical connection strings or placeholder syntax. Their drivers and deployment needs differ.", challenge: "Design a MySQL connection workflow, parameterised query and transaction. Explain credentials, connection cleanup and rollback." },
  36: { concept: "MongoDB stores documents in collections rather than requiring every record to share an identical relational row shape.", analogy: "A document is like one complete folder for an entity: related fields and nested information can live together.", terms: "document, collection, BSON, embedded document, query, index", code: "vessel = {\"name\": \"Aurora\", \"crew\": {\"lead\": \"Mira\"}, \"tags\": [\"night\", \"coastal\"]}\nprint(vessel[\"crew\"][\"lead\"])\nprint(\"night\" in vessel[\"tags\"])", explanation: "Nested keys access embedded documents; membership checks whether a tag exists in the list. MongoDB stores document records in collections.", mistake: "Choosing a document database merely because it has flexible fields, without considering relationships, transactions and query patterns.", challenge: "Model vessel and crew documents, query by a nested field, update a tag, and explain when embedding is useful." },
  37: { concept: "A data-access layer separates persistence details from business rules; SQLAlchemy provides SQL construction and ORM mapping with managed connection lifecycles.", analogy: "A repository is a translator between application language and database language. The service asks for a vessel; the repository knows how to fetch it.", terms: "engine, connection, transaction, ORM, model, repository, parameter binding", code: "from sqlalchemy import create_engine, text\n\nengine = create_engine(\"sqlite:///harbor.db\")\nwith engine.begin() as connection:\n    connection.execute(text(\"CREATE TABLE IF NOT EXISTS vessels (name TEXT)\"))\n    connection.execute(text(\"INSERT INTO vessels (name) VALUES (:name)\"), {\"name\": \"Aurora\"})", explanation: "create_engine configures database connectivity. engine.begin opens a transaction scope; the context commits on success and rolls back on failure.", mistake: "Opening a new connection for every tiny operation without a lifecycle strategy, or mixing SQL strings with user data.", challenge: "Separate a service method from repository methods, use a transaction boundary, and test the service with a fake repository." },
  38: { concept: "Descriptive statistics summarize a dataset while measures of spread and distribution reveal how values vary.", analogy: "A single average is like reporting the average temperature of a week: it can hide a very hot day and a very cold day.", terms: "mean, median, range, variance, standard deviation, percentile, outlier", code: "values = [8, 9, 10, 40]\nordered = sorted(values)\nmedian = (ordered[1] + ordered[2]) / 2\nmean = sum(values) / len(values)\nprint(mean, median)", explanation: "The mean is 16.75, pulled upward by 40. The median is 9.5, which better reflects the middle of this small ordered set.", mistake: "Treating the mean as a complete description or ignoring outliers and sample size.", challenge: "Compare two datasets with the same mean but different spread. Calculate mean, median, range and explain which summary is most informative." },
  39: { concept: "A NumPy ndarray stores homogeneous numerical data efficiently and supports vectorised operations, shape-aware indexing and broadcasting.", analogy: "A NumPy array is like a numbered tray of values where one operation can be applied to every compartment at once.", terms: "ndarray, shape, dtype, vectorisation, axis, broadcasting", code: "import numpy as np\n\nloads = np.array([10, 12, 15, 18])\nprint(loads * 2)\nprint(loads.mean())\nprint(loads.shape, loads.dtype)", explanation: "Multiplication applies to every element. mean calculates a summary. shape reports dimensions and dtype reports the stored element type.", mistake: "Assuming Python list multiplication performs numeric scaling; list * 2 repeats the list instead.", challenge: "Create a two-dimensional array, inspect its shape, select one column and demonstrate a broadcast operation." },
  40: { concept: "Pandas Series and DataFrames combine labelled data with filtering, grouping, joining and reshaping operations.", analogy: "A DataFrame is like a spreadsheet that can be queried and transformed with repeatable code.", terms: "Series, DataFrame, index, filter, groupby, merge, missing value", code: "import pandas as pd\n\ndf = pd.DataFrame({\"dock\": [\"A\", \"B\", \"A\"], \"load\": [10, 18, 14]})\nprint(df[df[\"load\"] > 10])\nprint(df.groupby(\"dock\")[\"load\"].mean())", explanation: "Boolean filtering selects rows where load exceeds 10. groupby divides rows by dock and calculates each group mean load.", mistake: "Confusing a DataFrame column with a plain Python list or forgetting that missing values need explicit handling.", challenge: "Load a small table, filter rows, fill or inspect missing data, group by dock and merge a second table." },
  41: { concept: "A chart maps data values to visual marks and scales; labels, axes and chart choice determine whether the visual communicates honestly.", analogy: "A chart is a map for numbers. Axes and labels are its legend; without them, the viewer cannot reliably interpret what the marks mean.", terms: "figure, axes, plot, histogram, scatter, label, scale", code: "import matplotlib.pyplot as plt\n\nloads = [10, 12, 15, 18]\ndays = [1, 2, 3, 4]\nfig, ax = plt.subplots()\nax.plot(days, loads, marker=\"o\")\nax.set_xlabel(\"Day\")\nax.set_ylabel(\"Load\")\nax.set_title(\"Dock load over time\")\nplt.show()", explanation: "subplots creates a figure and axes. plot maps days to x and loads to y. Labels explain units and meaning. show renders the figure.", mistake: "Choosing a chart type that hides the data structure or omitting units and labels.", challenge: "Create a line chart, bar chart and histogram from suitable sample data. Explain what question each chart answers and what it cannot show." },
  42: { concept: "A defensible analysis connects a question to source data, documented cleaning, transparent transformations, appropriate summaries and limitations.", analogy: "A data insight is an evidence trail: someone else should be able to follow where the data came from and how you reached the conclusion.", terms: "data acquisition, cleaning, transformation, provenance, reproducibility, limitation", code: "records = [{\"dock\": \"A\", \"load\": 12}, {\"dock\": \"B\", \"load\": 18}, {\"dock\": \"C\", \"load\": 9}]\nloads = [row[\"load\"] for row in records]\nprint(\"mean:\", sum(loads) / len(loads))\nprint(\"highest:\", max(loads))", explanation: "The code derives summaries from records. A real analysis must also verify definitions, missing data, sample coverage and whether the sample supports the claim.", mistake: "Presenting a correlation or small sample summary as proof of causation or a universal pattern.", challenge: "Create a mini analysis with a question, source description, cleaning rule, two summaries, one chart and a limitations paragraph." },
  43: { concept: "Complexity describes how an algorithm’s time and memory use grow as input size increases; Big-O focuses on growth rather than exact seconds.", analogy: "Complexity asks how much more work is needed when the input becomes ten or a thousand times larger.", terms: "input size, time complexity, space complexity, Big-O, linear, logarithmic", code: "def contains_duplicate(values):\n    seen = set()\n    for value in values:\n        if value in seen:\n            return True\n        seen.add(value)\n    return False", explanation: "The loop visits each value once on average. Set membership is average constant time, so expected runtime grows linearly with n; the set uses extra space.", mistake: "Comparing algorithms using one timing run on tiny data instead of reasoning about growth and measuring appropriately.", challenge: "Compare nested-loop duplicate detection with a set-based approach. State expected time and space complexity and explain the trade-off." },
  44: { concept: "Data structures organise information around operations: stacks are LIFO, queues are FIFO, hash tables support average fast lookup, and heaps expose priorities.", analogy: "Choosing a data structure is choosing the rule for how items enter, leave and get found.", terms: "stack, queue, deque, hash table, heap, LIFO, FIFO", code: "from collections import deque\n\nstack = []\nstack.append(\"first\")\nstack.append(\"second\")\nprint(stack.pop())\nqueue = deque([\"first\", \"second\"])\nprint(queue.popleft())", explanation: "pop removes the newest stack item. popleft removes the oldest queue item. The structures produce different processing orders.", mistake: "Using a list pop(0) repeatedly for a large queue when deque.popleft is designed for efficient removal from the left.", challenge: "Implement stack-based undo, a queue for incoming jobs and a priority queue for urgent alerts. Explain why each structure fits." },
  45: { concept: "Trees represent hierarchy; graphs represent general connections. Traversals visit nodes systematically while tracking which nodes have already been seen.", analogy: "A tree is like an organisation chart. A graph is like a route map where one place may connect to many others and cycles may exist.", terms: "node, edge, root, tree, graph, DFS, BFS, visited", code: "from collections import deque\ngraph = {\"Harbor\": [\"North\", \"South\"], \"North\": [\"Warehouse\"], \"South\": [], \"Warehouse\": []}\nqueue = deque([\"Harbor\"])\nvisited = set()\nwhile queue:\n    node = queue.popleft()\n    if node in visited:\n        continue\n    visited.add(node)\n    print(node)\n    queue.extend(graph[node])", explanation: "The queue produces breadth-first order. visited prevents repeated work if a node can be reached by multiple routes or a cycle exists.", mistake: "Traversing a graph without a visited set and repeatedly revisiting nodes in a cycle.", challenge: "Represent a small route network, implement BFS and DFS, and explain how traversal order differs." },
  46: { concept: "Systematic problem solving defines inputs, outputs, constraints and invariants, then chooses decomposition, recursion, backtracking or dynamic programming where appropriate.", analogy: "A hard problem is a large journey. Break it into checkpoints, prove what stays true, and avoid repeating work you have already solved.", terms: "decomposition, invariant, recursion, backtracking, memoization, dynamic programming", code: "def binary_search(values, target):\n    low, high = 0, len(values) - 1\n    while low <= high:\n        middle = (low + high) // 2\n        if values[middle] == target:\n            return middle\n        if values[middle] < target:\n            low = middle + 1\n        else:\n            high = middle - 1\n    return -1", explanation: "Each iteration discards half the sorted search range. The invariant is that if the target exists, it remains between low and high.", mistake: "Applying binary search to unsorted data or updating a boundary incorrectly and accidentally skipping a candidate.", challenge: "Solve a search problem by writing the invariant first, then implement and test empty, one-item, present and absent targets." },
  47: { concept: "Threads allow multiple flows of execution in one process; they share memory, so shared mutable state needs synchronization.", analogy: "Threads are workers in the same room: they can share tools easily, but two workers changing the same clipboard at once can cause confusion.", terms: "thread, process, shared state, race condition, lock, executor", code: "from concurrent.futures import ThreadPoolExecutor\n\ndef read_dock(name):\n    return f\"{name} ready\"\n\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    results = list(pool.map(read_dock, [\"A\", \"B\"]))\nprint(results)", explanation: "The executor schedules the function for each item and collects results in input order. Threads share the process memory.", mistake: "Assuming threads always speed up CPU-heavy Python code; the GIL and workload type affect performance.", challenge: "Run independent I/O-style tasks with a thread pool, then explain why shared counters need a lock." },
  48: { concept: "Asyncio runs coroutines cooperatively. await suspends the current coroutine while an awaited operation is pending so other tasks can progress.", analogy: "Async work is like a single receptionist handling several requests: while one caller is waiting, the receptionist can serve another.", terms: "coroutine, async, await, event loop, task, cancellation", code: "import asyncio\n\nasync def ping(name):\n    await asyncio.sleep(0.01)\n    return f\"{name}: pong\"\n\nasync def main():\n    results = await asyncio.gather(ping(\"A\"), ping(\"B\"))\n    print(results)\n\nasyncio.run(main())", explanation: "async def creates a coroutine function. gather schedules both coroutines; while each awaits sleep, the event loop can run the other.", mistake: "Calling an async function without awaiting or scheduling its coroutine, so the work never actually runs.", challenge: "Run two independent async waits concurrently, compare with sequential awaits, and explain why async helps I/O waiting rather than CPU-bound work." },
  49: { concept: "Performance work begins with measurement. Timing estimates elapsed time; profiling identifies where a program spends time and memory tools reveal allocation costs.", analogy: "Do not guess which room is noisy—measure the whole building, then inspect the room responsible for the noise.", terms: "benchmark, profiler, bottleneck, perf_counter, CPU-bound, memory", code: "import time\nstart = time.perf_counter()\nsum(range(100_000))\nelapsed = time.perf_counter() - start\nprint(f\"Elapsed: {elapsed:.6f}s\")", explanation: "perf_counter provides a high-resolution clock suitable for measuring elapsed duration. The result is evidence for this run, not a universal speed guarantee.", mistake: "Timing one tiny run and drawing broad conclusions without controlling environment, input size or repeated measurements.", challenge: "Benchmark two approaches over increasing input sizes, repeat measurements, and explain which part is the bottleneck." },
  50: { concept: "Reliable applications validate at boundaries, make configuration explicit, handle failures, log useful context and protect secrets.", analogy: "A production application needs more than a successful demo: it needs seatbelts, warning lights and a safe way to recover.", terms: "configuration, environment variable, validation, logging, secret, boundary", code: "import os\nmode = os.getenv(\"APP_MODE\", \"development\")\n\ndef require_name(value):\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"name is required\")\n    return value.strip()\n\nprint(mode)\nprint(require_name(\"Aurora\"))", explanation: "The environment provides deployment configuration. The function rejects non-text or blank names before returning a cleaned value.", mistake: "Hard-coding API keys or database passwords in source code and committing them to version control.", challenge: "Add input validation, environment-based configuration, structured logging and safe error handling to a small service." },
  51: { concept: "A web application serves browser requests through routes, application logic and responses; the browser is a client, not the Python program itself.", analogy: "A web app is a restaurant: the browser is the customer, the route is the counter, application logic prepares the order, and the response returns it.", terms: "client, server, route, request, response, template, session", code: "def dock_status():\n    return {\"dock\": \"North\", \"status\": \"ready\"}\n\nprint(dock_status())", explanation: "This function represents the application logic a web route might call. A web framework receives the HTTP request and sends the returned data as a response.", mistake: "Confusing frontend code running in the browser with backend Python code running on the server.", challenge: "Map a browser request through route, validation, service and response. Identify which steps run in the browser and which run on the server." },
  52: { concept: "FastAPI maps Python functions to HTTP routes and uses type declarations and schemas to validate and document request/response data.", analogy: "FastAPI turns a Python function into a service counter with a defined address, accepted inputs and predictable response.", terms: "FastAPI, route decorator, Pydantic, schema, dependency injection, OpenAPI", code: "from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\nclass VesselIn(BaseModel):\n    name: str\n\n@app.post(\"/vessels\")\ndef create_vessel(vessel: VesselIn):\n    return {\"name\": vessel.name, \"status\": \"registered\"}", explanation: "The decorator registers a POST route. FastAPI validates the request body against VesselIn before calling the function.", mistake: "Assuming a type hint alone validates arbitrary business rules; schema validation and domain validation solve related but different problems.", challenge: "Define a request schema, a GET route and a POST route. Add a business-rule validation and distinguish validation errors from server errors." },
  53: { concept: "Automation turns a repeatable procedure into code, using explicit paths, predictable rules, logging and safe handling of unexpected files.", analogy: "Automation is a checklist performed consistently by a program. People should still decide what to do when an unusual case appears.", terms: "automation, glob, path, batch processing, idempotency, dry run", code: "from pathlib import Path\n\nfor path in Path(\".\").glob(\"*.txt\"):\n    print(path.name)", explanation: "Path.glob finds paths matching a pattern. The loop handles each matching path one at a time; this example only reports names and does not modify files.", mistake: "Running destructive batch operations without a dry run, backup or clear selection rule.", challenge: "Create a dry-run file organiser that reports proposed moves before performing them. Make the operation safe to repeat." },
  54: { concept: "Supervised learning fits a model using features and known targets, then evaluates predictions on data held out from training.", analogy: "Training is practice with answer keys; testing is an exam using examples the model has not seen during practice.", terms: "feature, target, training set, test set, fit, predict, leakage", code: "from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\nX = [[20, 2], [35, 5], [50, 8], [25, 3], [60, 9], [40, 6]]\ny = [0, 0, 1, 0, 1, 1]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=7, stratify=y)\nmodel = LogisticRegression()\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)\nprint(accuracy_score(y_test, predictions))", explanation: "X contains feature rows and y contains target labels. fit learns parameters from training rows; predict uses held-out rows; accuracy compares predictions with true labels.", mistake: "Preprocessing the entire dataset before splitting, which can leak information from the test set into training.", challenge: "Identify features and target, split data before fitting preprocessing, train a baseline model and explain why the test set must remain unseen." },
  55: { concept: "Model evaluation uses validation strategy and task-appropriate metrics; confusion matrices, precision, recall, F1 and ROC/AUC reveal different error patterns.", analogy: "A model scorecard should show what kinds of mistakes the model makes, not just one percentage that hides them.", terms: "confusion matrix, precision, recall, F1, threshold, ROC, AUC, cross-validation", code: "from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score\nactual = [0, 0, 0, 1, 1, 1]\npredicted = [0, 0, 1, 1, 0, 1]\nprint(confusion_matrix(actual, predicted))\nprint(precision_score(actual, predicted))\nprint(recall_score(actual, predicted))\nprint(f1_score(actual, predicted))", explanation: "The confusion matrix counts true and false predictions. Precision focuses on predicted positives; recall focuses on actual positives; F1 balances both.", mistake: "Using accuracy alone on imbalanced classes or comparing metrics without stating which class is considered positive.", challenge: "Construct an imbalanced example where accuracy looks high but recall is poor. Explain the business cost of false positives and false negatives." },
  56: { concept: "A distributable Python project needs package layout, metadata, declared dependencies, build configuration and often a command-line entry point.", analogy: "Packaging is putting your toolbox into a labelled box with an instruction sheet so another person can install and use it.", terms: "package, distribution, wheel, source distribution, pyproject.toml, entry point", code: "project = {\"name\": \"harbor-tools\", \"version\": \"0.1.0\", \"dependencies\": [\"requests>=2.31\"], \"entry_point\": \"harbor_tools.cli:main\"}\nprint(project[\"name\"])\nprint(project[\"version\"])", explanation: "Metadata tells build tools the project identity and dependencies. An entry point maps a command name to an importable function.", mistake: "Confusing a source repository with an installable distribution, or omitting runtime dependencies from metadata.", challenge: "Design a src-layout package with pyproject metadata, one dependency and a CLI entry point. Explain how another developer installs it." },
  57: { concept: "API security begins by treating external input as untrusted, validating shape and meaning, authenticating identity and authorizing permitted actions.", analogy: "A locked door has two questions: who are you, and are you allowed into this room? Authentication and authorization answer different questions.", terms: "validation, authentication, authorization, least privilege, secret, rate limit", code: "def update_vessel(user, vessel_id, payload):\n    if not isinstance(payload.get(\"name\"), str) or not payload[\"name\"].strip():\n        raise ValueError(\"valid name required\")\n    if vessel_id not in user[\"editable_vessels\"]:\n        raise PermissionError(\"not allowed\")\n    return {\"id\": vessel_id, \"name\": payload[\"name\"].strip()}", explanation: "The payload is validated first. The user is then checked for permission to modify the requested vessel. Valid data alone does not grant access.", mistake: "Treating a hidden button or a user-supplied ID as proof of authorization. The server must enforce permissions.", challenge: "Threat-model a create/update endpoint. Validate input, check ownership, protect secrets and define safe error responses." },
  58: { concept: "Architecture turns requirements into responsibilities, boundaries, data flow, interfaces, persistence choices, failure handling and testable milestones.", analogy: "Architecture is the floor plan before construction: it shows where responsibilities live and how rooms connect.", terms: "requirement, component, boundary, interface, data flow, repository, service", code: "class VesselService:\n    def __init__(self, repository):\n        self.repository = repository\n    def register(self, name):\n        if not name.strip():\n            raise ValueError(\"name is required\")\n        return self.repository.save({\"name\": name.strip()})", explanation: "The service owns the business rule and delegates persistence to a repository. That boundary allows the service to be tested without a real database.", mistake: "Starting with a framework or database before clarifying requirements, responsibilities and failure modes.", challenge: "Create a component diagram in text, define interfaces, identify failure paths and write milestones with demonstrable acceptance criteria." },
  59: { concept: "Monitoring observes a running system through health checks, logs, metrics and traces so operators can detect and diagnose changes after deployment.", analogy: "A dashboard is the instrument panel of a ship: it helps the crew notice trouble before passengers report it.", terms: "health check, log, metric, trace, alert, latency, availability", code: "def health_status(database_ok, queue_ok):\n    if database_ok and queue_ok:\n        return {\"status\": \"healthy\"}\n    return {\"status\": \"degraded\"}\n\nprint(health_status(True, False))", explanation: "The health check combines dependency states into a service status. Real monitoring also records latency, errors, traffic and resource use over time.", mistake: "Treating a single successful health endpoint as proof that every user workflow is working correctly.", challenge: "Choose three service metrics, define alert thresholds, add structured context to an error log and distinguish liveness from readiness." },
  60: { concept: "A capstone integrates concepts into a working system with requirements, architecture, implementation, tests, documentation and a review of trade-offs.", analogy: "A capstone is a complete voyage, not a single syntax exercise: plan the route, build the vessel, test it, and explain the decisions.", terms: "requirement, acceptance criteria, architecture, integration, regression test, trade-off", code: "project = {\"name\": \"Harbor Master\", \"status\": \"building\", \"features\": [\"vessel registry\", \"status reports\"]}\nprint(project[\"name\"])\nprint(len(project[\"features\"]))", explanation: "The dictionary models a small project record. A real capstone expands this into modules, persistence, interfaces, tests and operational considerations.", mistake: "Building features without defining what “done” means, then discovering too late that important requirements were missed.", challenge: "Write a project brief, define acceptance criteria, plan modules and data, implement a vertical slice, test failure paths and prepare a demo." },
};

const deeplyExpandLesson = (lessonNumber: number, guide: TeachingGuide): TeachingGuide => {
  const prompt = typeof guide.exercise === 'string' ? guide.exercise : guide.exercise.prompt
  const answer = typeof guide.exercise === 'string'
    ? (guide.answer ?? 'A correct solution demonstrates the lesson concept and explains its behaviour.')
    : guide.exercise.answer
  const originalCode = guide.code.trim()
  const codeLines = originalCode.split('\n').filter((line: string) => line.trim().length > 0)
  const firstStep = guide.steps[0] ?? `Begin by understanding: ${guide.question}`
  const secondStep = guide.steps[1] ?? guide.why
  const thirdStep = guide.steps[2] ?? `Run the example and compare the result with your prediction.`
  const fourthStep = guide.steps[3] ?? `Change one input and observe how the behaviour changes.`
  const clean = (value: string) => value.replace(/\s+/g, ' ').trim()
  const shortQuestion = clean(guide.question).replace(/[?]+$/, '')
  const title = shortQuestion.charAt(0).toLowerCase() + shortQuestion.slice(1)
  const walkthrough = codeLines.map((line: string, index: number) => ({
    line: index + 1,
    code: line,
    explanation: `Python reaches this instruction at step ${index + 1}. Read it from left to right: identify the names or values, identify the operation being requested, and ask what information this line contributes to the lesson. ${line.trim().startsWith('#') ? 'Because this line is a comment, Python ignores it during execution; it is written for the person reading the program.' : 'If this line uses a name, Python looks up the value currently associated with that name. If it calls a function or method, Python evaluates the arguments before carrying out that call.'}`,
  }))
  const lessonExamples = [
    {
      title: '01 · Read the original example slowly', code: originalCode,
      explanation: `This is the lesson's central example. It demonstrates ${title}. Before running it, read the code once without trying to memorise it. Find the values, names, operations, and any blocks or function calls.`,
      whatPythonDoes: `${guide.whatPythonDoes} Python follows the instructions in their defined order; each expression is evaluated before its result is used by the surrounding statement.`,
      tryIt: `Predict the result first. Then run this exact code, compare the output with your prediction, and explain each line in your own words.`,
      outputExplanation: `Use the output produced by Harbor Console as evidence. Explain which source instruction caused each visible result; if a line produces no visible output, explain what state or value it changes instead.`,
    },
    {
      title: '02 · Trace the example one instruction at a time', code: originalCode,
      explanation: `A trace is a written record of what the program is doing. Do not jump to the final result. Follow the first instruction, record the values it uses, then move to the next instruction. This is especially useful when several operations depend on earlier results.`,
      whatPythonDoes: `Python evaluates each instruction when execution reaches it. A value created or changed by an earlier instruction may affect what a later instruction does. The exact order is the order expressed by the code and its control flow.`,
      tryIt: `Create a small trace table with columns called Step, Instruction, Values known, and Result. Fill one row for each non-empty source line.`,
      outputExplanation: `Your trace should explain not only what appeared, but where each result came from. If the program changes data without printing it, record that state change too.`,
    },
    {
      title: '03 · Change one value and predict again', code: originalCode,
      explanation: `Programmers learn cause and effect by making controlled changes. Keep the structure the same and change one meaningful input, value, argument, or condition related to ${title}. If you change several things together, it becomes harder to know which change caused the new behaviour.`,
      whatPythonDoes: `Python executes the revised source. The changed value may affect the expression that uses it and any later instruction that depends on the result. Unrelated instructions do not automatically change.`,
      tryIt: `Choose one value or input in the example, write down the old and new values, predict what should change, then run the revised code.`,
      outputExplanation: `Compare the original and revised results. Name the exact value you changed and explain the chain of instructions affected by that change.`,
    },
    {
      title: '04 · Test a different but valid case', code: originalCode,
      explanation: `A single successful example does not prove that you understand a concept. Try a second valid case: use a different value, a different record, a different argument, or another realistic input that still belongs to this lesson.`,
      whatPythonDoes: `The same Python rules apply to the new case. The result may differ because the data differs, while the underlying operation or design remains the same.`,
      tryIt: `Invent a second realistic input for this lesson. State what you expect before running it, then compare the actual result.`,
      outputExplanation: `Explain which parts of the result changed because the input changed and which parts stayed the same because the program's structure stayed the same.`,
    },
    {
      title: '05 · Inspect a boundary or unusual case', code: originalCode,
      explanation: `A boundary case sits at an edge of the problem: an empty collection, zero, one item, a missing value, the smallest allowed value, or a value just outside an expected range. The relevant boundary depends on this lesson's concept.`,
      whatPythonDoes: `Python applies the same language rules, but boundary data can expose assumptions that an ordinary example does not reveal. A robust program makes those assumptions explicit and handles them deliberately.`,
      tryIt: `Identify one edge case that makes sense for this lesson. Predict whether the current code handles it, then test it safely.`,
      outputExplanation: `Describe whether the result is expected, surprising, or an error. Explain what the edge case teaches you about the limits of the current example.`,
    },
    {
      title: '06 · Find and repair a likely mistake', code: originalCode,
      explanation: `Debugging means finding the reason actual behaviour differs from intended behaviour. Start with one likely mistake related to the current topic: a wrong value, a misspelled name, an incorrect operator, a missing conversion, a misplaced block, or an assumption about the data.`,
      whatPythonDoes: `If the mistake creates invalid syntax or an invalid operation, Python reports an error. If the mistake is syntactically valid but logically wrong, the program may run and produce an incorrect result. Those are different problems and need different debugging approaches.`,
      tryIt: `Write down one plausible mistake, explain why it would be a mistake, then create a corrected version. Change only the faulty part.`,
      outputExplanation: `Explain what was wrong, what you changed, and why the corrected version now matches the intended behaviour.`,
    },
  ]
  const deepDive = [
    { title: '1 · Start with the problem, not the syntax', body: `This lesson is about ${guide.question}. First imagine the real problem without Python. What information do you have? What result or behaviour do you need? What would a person do manually? Programming means describing those steps precisely enough that Python can carry them out. The goal is not to memorise a line of code; it is to understand why that line is useful.`, code: originalCode, breakdown: [{ part: 'problem', meaning: 'The task or question the program is intended to solve.' }, { part: 'instruction', meaning: 'A precise direction written in Python.' }, { part: 'result', meaning: 'The value, output, or state change produced by executing the instruction.' }], whatPythonDoes: guide.whatPythonDoes, tryIt: `Describe the problem in one plain-English sentence before reading the code again.` },
    { title: '2 · Understand the important words', body: `The explanation says: ${guide.why} A technical term is simply a short name for an idea. Do not skip a term because it looks familiar. In this lesson, ${title} is the central idea. Read the explanation and translate each sentence into everyday language. If a word describes an action, ask what changes. If it describes data, ask what information it represents. If it describes a rule, ask when that rule applies.`, code: originalCode, breakdown: [{ part: 'concept', meaning: 'The idea this lesson is teaching.' }, { part: 'value or data', meaning: 'The information the program works with.' }, { part: 'behaviour', meaning: 'What the program does when it runs.' }], whatPythonDoes: `Python does not understand the human intention behind the program. It follows the language rules represented by the source code. ${guide.whatPythonDoes}`, tryIt: `Rewrite the lesson's main idea as if you were explaining it to a friend who has never programmed.` },
    { title: '3 · Why this tool or technique exists', body: `A useful programming feature solves a recurring problem. Without it, programmers would have to repeat work, manage details manually, or write code that is harder to read and change. ${guide.why} Think of the feature as a tool: the tool is useful because of the problem it removes, not because its name is important.`, code: originalCode, breakdown: [{ part: 'without the concept', meaning: 'The awkward or error-prone approach a programmer might otherwise use.' }, { part: 'with the concept', meaning: 'The clearer or more reliable approach this lesson introduces.' }], whatPythonDoes: `The example demonstrates the practical purpose of the feature: ${guide.whatPythonDoes}`, tryIt: `Write one sentence describing what would become harder if you did not have this concept.` },
    { title: '4 · Read the code from the outside inward', body: `When code looks complicated, do not try to understand every character at once. First find the overall shape: is there an assignment, a function call, a condition, a loop, a class, a data structure, or an import? Then inspect the smaller parts. Parentheses often group arguments or expressions; brackets may describe a collection or an index; dots may access an attribute or method; colons often introduce a block or slice. The meaning depends on the exact Python construct, so use the surrounding code as context.`, code: originalCode, breakdown: [{ part: 'outer structure', meaning: 'The main statement or construct that determines what kind of instruction this is.' }, { part: 'inner expression', meaning: 'The smaller value or operation used by that statement.' }, { part: 'names and punctuation', meaning: 'The identifiers and symbols that connect the parts according to Python syntax.' }], whatPythonDoes: `Python first has to parse the structure of the source. It then evaluates the required expressions and performs the operation described by the statement.`, tryIt: `Circle or list the main statement first. Then identify its smaller expressions and explain how they fit together.` },
    { title: '5 · Line-by-line walkthrough', body: `Now follow the actual lesson code. A line is not automatically one complete idea: a line can call a function, assign a value, start a block, or contain several expressions. Read each line in order and ask four questions: What information does it use? What operation does it perform? Does it create or change anything? What later instruction depends on it?`, code: originalCode, breakdown: walkthrough.map((item: any) => ({ part: `Line ${item.line}: ${item.code}`, meaning: item.explanation })), whatPythonDoes: `The walkthrough is a reasoning aid, not a replacement for running the code. ${guide.whatPythonDoes}`, tryIt: `Cover the explanation and explain each source line aloud. Then uncover it and check what you missed.` },
    { title: '6 · Follow execution and data movement', body: `Execution is the act of carrying out the program. Values may be created, read, transformed, passed to a function, stored, compared, or returned. Keep track of where information comes from and where it goes next. This is the key to understanding programs that have more than one instruction.`, code: originalCode, breakdown: [{ part: 'before execution', meaning: 'The source code describes what Python should do; the instructions have not yet produced their runtime effects.' }, { part: 'during execution', meaning: 'Python evaluates expressions and carries out statements in the order required by the program.' }, { part: 'after execution', meaning: 'You can inspect output, returned values, saved data, or the resulting program state.' }], whatPythonDoes: guide.whatPythonDoes, tryIt: `Draw arrows between the values produced by one instruction and the later instructions that use them.` },
    { title: '7 · Predict the result before running', body: `Prediction is not a guessing game. It is a way to check whether your mental model matches Python's rules. Read the code, work out the values, and write down what you expect. Then run the code. If your prediction is wrong, compare the two carefully. The difference points to the rule you need to understand better.`, code: originalCode, breakdown: [{ part: 'predict', meaning: 'Work out the expected behaviour before execution.' }, { part: 'run', meaning: 'Let Python execute the source code.' }, { part: 'compare', meaning: 'Identify where the actual result differs from the prediction.' }], whatPythonDoes: `The runtime result is determined by the actual values and Python semantics, not by what the programmer hoped would happen.`, tryIt: `Write a prediction for the original example and for one changed input. Only then run both versions.` },
    { title: '8 · Common mistakes and how to recover', body: `A beginner mistake is usually a mismatch between what the programmer thinks a line means and what Python actually interprets. Common categories include syntax mistakes (the code is not written in a valid form), runtime errors (an operation cannot be completed), and logic mistakes (the program runs but does the wrong thing). Read the error or incorrect result as evidence. Locate the smallest relevant part, explain the cause, make one repair, and test again.`, code: originalCode, breakdown: [{ part: 'syntax problem', meaning: 'Python cannot understand the structure of the source.' }, { part: 'runtime problem', meaning: 'The source runs far enough to attempt an operation that fails.' }, { part: 'logic problem', meaning: 'The program runs, but the chosen instructions do not solve the intended problem.' }], whatPythonDoes: `Python reports many syntax and runtime problems, but it cannot know every incorrect intention. A program can be valid Python and still contain a logic bug.`, tryIt: `Create one deliberate mistake related to this lesson, predict its category, run it, and repair it.` },
    { title: '9 · Change the example without losing the idea', body: `Copying an example can help you begin, but understanding appears when you can adapt it. Keep the central idea and change the data, names, values, or scenario. Then explain which parts are essential and which parts are simply choices in the example.`, code: originalCode, breakdown: [{ part: 'essential part', meaning: 'The rule or operation that makes the example demonstrate this lesson.' }, { part: 'replaceable part', meaning: 'A value, name, or scenario that can change without changing the core idea.' }], whatPythonDoes: `Python applies the same rules to the changed program. Your job is to predict which behaviour stays the same and which behaviour changes.`, tryIt: `Create a second example about a different Harbor scenario while keeping the same underlying concept.` },
    { title: '10 · Check whether you truly understand', body: `You understand a concept when you can do more than recognise the finished code. You should be able to explain the problem, define the important words, predict the behaviour, write a small example from memory, change it safely, recognise a likely mistake, and explain why your solution works. The exercises below move from guided recognition to independent application.`, code: originalCode, breakdown: [{ part: 'explain', meaning: 'Describe the idea in plain language.' }, { part: 'predict', meaning: 'Reason about what the program will do.' }, { part: 'build', meaning: 'Create a new solution without copying the exact example.' }, { part: 'debug', meaning: 'Find and repair a mistake using evidence.' }], whatPythonDoes: `The lesson is complete when you can connect the intended problem to the Python instructions and explain the result.`, tryIt: `Before moving on, complete the first five exercises without looking at the answer. Return to the walkthrough only when you need a hint.` },
  ]
  const exerciseSpecs = [
    ['01 · Identify the concept', `In your own words, explain what this lesson means by ${title}. Include the problem it solves and one situation where you would use it.`, 'Start with the sentence: “This is useful when…” Then connect that sentence to the lesson example.', 'A plain-language explanation that correctly describes the lesson concept and its purpose.'],
    ['02 · Explain the original code', `Use the original example and explain what every non-empty line contributes. Do not simply repeat the code; describe its job.`, 'Take one source line at a time. Ask what information it uses and what it does with that information.', 'A line-by-line explanation that correctly describes the role of each instruction.'],
    ['03 · Predict before running', `Predict the result or behaviour of the original example before running it. Write down the reasoning that leads to your prediction.`, 'Trace the values and instructions in order. Do not skip an intermediate operation.', 'A prediction plus reasoning that matches the program when it is run.'],
    ['04 · Reproduce the core idea', `Write a small new program that demonstrates ${title} in a Harbor-related situation. Do not copy the original names and values unchanged.`, 'Keep the same core technique, but choose your own simple data and names.', 'A working small program that demonstrates the same concept in a new situation.'],
    ['05 · Change one input', `Start with the original example. Change one meaningful value or input, predict the effect, run it, and explain the difference.`, 'Change one thing only. Record the original and replacement values before running.', 'A correct before-and-after comparison that identifies the effect of the single change.'],
    ['06 · Explain a technical term', `Choose one technical word used in this lesson. Define it in everyday language and explain where it appears in the code.`, 'Avoid using the same technical word in your definition. Give a small concrete example.', 'A clear definition and a correct connection to the lesson code.'],
    ['07 · Build a second example', `Create a second valid example of the lesson concept using different data, names, or a different realistic situation. Explain why it still demonstrates the same idea.`, 'Do not change the central rule. Change the scenario around it.', 'A second working example with an explanation of the shared concept.'],
    ['08 · Find the boundary case', `Identify an edge case for this lesson. Explain why it is an edge case, predict what the current example would do, and test or describe a safe test.`, 'Think about empty, missing, zero, one-item, smallest, largest, or unexpected data where relevant.', 'A relevant boundary case and a reasoned explanation of its behaviour.'],
    ['09 · Diagnose a mistake', `Describe one beginner mistake someone could make while using this lesson's concept. Show the incorrect idea, explain why it is wrong, and provide a correction.`, 'Think about a wrong value, name, operator, conversion, indentation, argument, or assumption that fits this topic.', 'A plausible topic-related mistake, its cause, and a correct repair.'],
    ['10 · Read and annotate', `Annotate the original code by adding comments that explain the purpose of the important instructions. Keep the program's behaviour unchanged.`, 'Comments should explain why a line is present or what a tricky part means, not merely repeat the line.', 'The same program behaviour with useful, accurate explanatory comments.'],
    ['11 · Compare two approaches', `Describe a simple alternative way to approach the same problem. Compare it with the lesson's technique and explain one advantage of the lesson's approach.`, 'Think about readability, repetition, reliability, memory, clarity, or ease of change as appropriate.', 'A fair comparison that names a meaningful trade-off and explains when the lesson technique helps.'],
    ['12 · Extend the example', `Extend the original example with one additional requirement that naturally belongs to this lesson. Explain what you added and why.`, 'First make the original example work. Then add only one new requirement.', 'A working extension that preserves the original behaviour and meets the added requirement.'],
    ['13 · Test more than the happy path', `Design at least three test cases for a program using this lesson's concept: an ordinary case, a boundary case, and an unusual or invalid case. State the expected behaviour for each.`, 'Tests are inputs plus expected outcomes. Include a case that could reveal an assumption.', 'Three relevant test cases with explicit expected behaviour and a reason for each.'],
    ['14 · Solve a small real problem', `Design a small Harbor task that would benefit from ${title}. Write the steps in plain English, implement the core solution in Python, and explain how the code maps to the steps.`, 'Start with the desired result. Break the task into the smallest actions Python can perform.', 'A relevant problem statement, a working implementation, and an explanation connecting the code to the plan.'],
    ['15 · Teach it back', `Teach this lesson to a complete beginner. Explain the problem, the key term, the code, the execution, the result, one mistake, and one new example without relying on unexplained jargon.`, 'Imagine the learner has never seen this feature. Define each new term before using it.', 'A complete beginner-friendly explanation that demonstrates understanding rather than memorisation.'],
  ]
  const detailedExercises = exerciseSpecs.map((spec: string[], index: number) => ({
    title: spec[0], prompt: spec[1], hint: spec[2], expected: spec[3],
    starterCode: index < 5 ? `${originalCode}\n\n# Add your work below` : '# Describe your plan, then write your Python solution below\n',
    points: index < 5 ? 5 : 10,
    guidedHints: [spec[2], `Now connect your idea to this lesson's core example: ${clean(guide.whatPythonDoes)}`, 'Check your result against the expected behaviour. Explain why the solution works, not only what you typed.'],
    correctExplanation: `A strong answer demonstrates the concept accurately, explains the reasoning, and checks the result against the requirement. ${spec[3]}`,
    incorrectExplanation: `Revisit the relevant step: ${clean(firstStep)} Then work through the task in smaller pieces. Check that your code demonstrates the lesson concept and that your explanation matches what Python actually does.`,
  }))
  return {
    ...guide,
    opening: guide.opening ?? `Welcome to Lesson ${lessonNumber}. We are going to learn ${title} from the beginning. You do not need to know this topic already. Start with the problem, learn the words, read the example slowly, predict what Python will do, and then run it. ${guide.why}`,
    deepDive,
    lineByLine: walkthrough,
    keyTerms: [
      { term: 'Concept', meaning: `The main idea this lesson teaches: ${title}.` },
      { term: 'Syntax', meaning: 'The structural rules that determine how Python code must be written.' },
      { term: 'Execution', meaning: 'The process of Python carrying out the instructions in a program.' },
      { term: 'Input', meaning: 'Information supplied to a program or operation.' },
      { term: 'Output', meaning: 'The result produced by a program, such as displayed text, a returned value, or changed data.' },
      { term: 'Debugging', meaning: 'The process of using evidence to find and fix the cause of incorrect behaviour.' },
    ],
    examples: lessonExamples,
    additionalExercises: detailedExercises,
    exercises: detailedExercises,
    exerciseGuide: {
      title: 'How to approach every exercise',
      instructions: [
        'Read the requirement twice. Identify exactly what the program must do.',
        'Underline the information the program needs and the result it must produce.',
        'Write the steps in plain English before writing Python.',
        'Start with the smallest working version. Do not add unrelated features.',
        'Predict what should happen before you run the code.',
        'Run it, compare the actual behaviour with the expected behaviour, and repair one issue at a time.',
        'Explain why the final solution works. A correct answer should make sense to another beginner.',
      ],
      originalPrompt: prompt,
      originalAnswer: answer,
      originalExplanation: guide.explanation,
    },
    lessonCheckpoint: {
      title: 'Before you leave this lesson',
      checks: [
        `I can explain ${title} in everyday language.`,
        'I can define the important terms without guessing.',
        'I can explain the original code line by line.',
        'I can predict the behaviour before running the code.',
        'I can change one input and explain the effect.',
        'I can identify and repair a likely beginner mistake.',
        'I can create a new example without copying the original unchanged.',
      ],
    },
    nextIdea: guide.nextIdea ?? `You have practised ${title}. Before moving on, make sure you can explain the idea without reading the guide, then connect it to the next lesson: ${clean(guide.question)}.`,
  }
}


/** Replace generic scaffolding with lesson-specific explanations, examples and practice. */
const authorTopicSpecificDepth = (lessonNumber: number, guide: TeachingGuide): TeachingGuide => {
  const expanded = deeplyExpandLesson(lessonNumber, guide);
  const profile = topicProfiles[lessonNumber];
  if (!profile) return expanded;
  const topic = guide.question.replace(/[?]+$/, '').toLowerCase();
  const originalCode = guide.code.trim();
  const focus = profile.concept;
  const teachingPoints = [
    {
      title: '01 · Begin with the real problem',
      body: `Before learning syntax, understand the problem this feature solves. ${guide.why} Imagine doing this task manually as the person responsible for a Harbor system. Identify what information you have, what decision or action is needed, and what result would count as success. ${profile.analogy} The Python feature is useful because it gives you a repeatable way to handle that problem.`,
      task: 'Describe the real-world problem, the information involved, and the result you want before writing code.',
      parts: [{part:'problem',meaning:guide.why},{part:'why this feature exists',meaning:profile.concept}],
    },
    {
      title: '02 · Understand the idea without Python words',
      body: `Put the technical vocabulary aside for a moment. ${profile.analogy} In everyday language, ${profile.concept} Think of one situation from school, home, work, or a familiar app where the same idea appears. The goal is to understand the behaviour first; syntax is simply how Python expresses it.`,
      task: 'Explain the idea to someone who has never programmed. Do not use technical terms until you have explained them.',
      parts: [{part:'everyday explanation',meaning:profile.analogy},{part:'Python meaning',meaning:profile.concept}],
    },
    {
      title: '03 · Learn every important word first',
      body: `These words appear in this lesson: ${profile.terms}. A technical term is a short label for a specific idea. Learn what each word means before trying to memorise a code example. When you see one of these terms in code or an explanation, connect it to a concrete value, operation, or behaviour.`,
      task: 'Write a one-sentence definition for every term, then add a tiny example that demonstrates each one.',
      parts: profile.terms.split(', ').map((term:string)=>({part:term,meaning:`In this lesson, ${term} refers to an idea used when working with ${topic}. ${profile.concept}`})),
    },
    {
      title: '04 · Know what Python receives',
      body: `A program works with actual values, not with the intention in your head. Before tracing the example, identify the information Python receives: literal values, names already defined, function arguments, collection contents, or input from a user. ${profile.code} Read the example and list every value that exists at the beginning.`,
      task: 'Make an inventory of the values and names present before the first statement executes.',
      parts: [{part:'input values',meaning:'The data supplied directly or indirectly to the code.'},{part:'existing names',meaning:'Names that already refer to values before this example begins.'},{part:'expected result',meaning:'The output or changed state the program is intended to produce.'}],
    },
    {
      title: '05 · Identify the shape of the data',
      body: `Ask what kind of information this topic handles. Is it a single value, text, a collection, a mapping, a sequence of operations, a file, a database record, or a response from another system? The shape matters because Python provides different operations for different kinds of data. ${profile.concept}`, 
      task: 'Name the data involved in the example and explain why its structure suits the task.',
      parts: [{part:'data shape',meaning:`Identify the structure used by this ${topic} example.`},{part:'reason for choosing it',meaning:'Explain what this structure makes easy and what limitations it has.'}],
    },
    {
      title: '06 · Read the syntax one symbol at a time',
      body: `Now inspect the actual Python syntax. Locate names, values, keywords, operators, brackets, parentheses, commas, colons, quotation marks, and indentation. Each symbol has a job. Do not treat punctuation as decoration: changing a quote, bracket, colon, or indentation level can change the meaning or make the code invalid.`,
      task: 'Mark every name, value, keyword, operator, delimiter and indentation level in the example.',
      parts: profile.code.split('\n').filter((line:string)=>line.trim()).map((line:string,i:number)=>({part:`Line ${i+1}: ${line}`,meaning:`Read this statement from its outer structure inward. Identify the values it uses, the operation it requests, and the result or state change it contributes to ${topic}.`})),
    },
    {
      title: '07 · Understand what each line is for',
      body: `Do not run the whole program as one unexplained block. Read one line at a time and ask: why is this line here? What information does it use? What does it create, change, check, or display? How does the next line depend on it? A line-by-line explanation should describe the purpose, not merely repeat the code in English.`,
      task: 'For every line, write its purpose and identify which later line depends on its result.',
      parts: profile.code.split('\n').filter((line:string)=>line.trim()).map((line:string,i:number)=>({part:`Line ${i+1}`,meaning:`${line.trim()} — explain the specific role this statement plays in the ${topic} example. ${profile.explanation}`})),
    },
    {
      title: '08 · Follow the order of execution',
      body: `Python does not understand the program all at once and magically produce the answer. It follows the language's execution rules. In a simple sequence it proceeds from top to bottom; functions, conditions, loops, exceptions, and asynchronous operations can change the path. For this example, identify the first action, the next action, and the point where the work is complete.`,
      task: 'Number the statements in the order Python executes them. If a branch or loop changes the path, show that path explicitly.',
      parts: [{part:'starting point',meaning:'What Python evaluates or executes first.'},{part:'next action',meaning:'What instruction is reached after the first action completes.'},{part:'completion',meaning:'What tells you the example has finished its work.'}],
    },
    {
      title: '09 · Track names and changing values',
      body: `When code assigns or updates information, keep track of the value before and after the statement. A name is not the same thing as the value it refers to. Some operations create a new value; others mutate an existing object. This difference is important when working with collections, objects, functions, and shared references.`,
      task: 'Create a before-and-after table for every name or object that the example changes.',
      parts: [{part:'before',meaning:'Record the value or object state before the statement.'},{part:'operation',meaning:'Explain the assignment, update, mutation, or rebinding that takes place.'},{part:'after',meaning:'Record the new value or state and explain what changed.'}],
    },
    {
      title: '10 · Understand the operation itself',
      body: `${profile.concept} This is the central rule to learn. Separate the operation into its inputs, the rule Python applies, and the result it produces. If the operation has multiple stages, explain each stage in order. Avoid memorising only the final output: understanding the rule lets you solve a new problem with different data.`,
      task: 'Explain the central operation as: inputs → Python rule → result. Include every intermediate stage.',
      parts: [{part:'inputs',meaning:'Identify the exact values or objects the operation receives.'},{part:'rule',meaning:profile.concept},{part:'result',meaning:profile.explanation}],
    },
    {
      title: '11 · Predict before running the code',
      body: `Prediction is a learning tool. Pause before running the example and write down what you think will happen. If the program displays output, predict every character and line. If it changes data, predict the final state. If it raises an exception, predict what condition causes it. A wrong prediction is useful because it reveals which part of your mental model needs attention.`,
      task: 'Write your prediction first, including intermediate values. Only then run the example and compare.',
      parts: [{part:'my prediction',meaning:'Your expected output, returned value, exception, or final state.'},{part:'evidence',meaning:'The Python rule that supports your prediction.'},{part:'comparison',meaning:'What matched and what differed after running the code.'}],
    },
    {
      title: '12 · Trace the example with a step table',
      body: `A trace makes invisible execution visible. Create one row for each meaningful statement or event. Record the current values, the operation Python performs, and what happens next. For a loop, include each iteration. For a function, record the arguments, local values, and returned result. For a collection, record its contents before and after an update.`,
      task: 'Build a trace table with columns for step, current values, Python action, and result.',
      parts: [{part:'step',meaning:'The statement or event being processed.'},{part:'current values',meaning:'The information available at that moment.'},{part:'Python action',meaning:'The rule or operation being applied.'},{part:'result',meaning:'The new value, output, branch, or state.'}],
    },
    {
      title: '13 · Explain the output or final result',
      body: `The result is not just something to copy. Explain why it appears. If text is displayed, identify where each part came from. If a number is calculated, show the arithmetic or conversion. If a collection is returned, explain its contents and ordering guarantees. If no output appears, explain whether the code changed state, returned a value, or simply completed without printing.`,
      task: 'Explain every part of the result and connect it to the exact statement that produced it.',
      parts: [{part:'visible result',meaning:'Write the exact output or describe the final state.'},{part:'source',meaning:'Identify the statement or operation responsible.'},{part:'reason',meaning:'Explain the language rule that makes this result happen.'}],
    },
    {
      title: '14 · Separate similar-looking ideas',
      body: `Beginners often confuse ideas that look similar but behave differently. In this topic, compare the central concept with the nearest related idea. ${profile.mistake} The distinction matters because choosing the wrong operation or structure can produce incorrect results, confusing code, or runtime errors.`,
      task: 'Write a comparison with two columns: what the ideas have in common and how their behaviour differs.',
      parts: [{part:'the concept in this lesson',meaning:profile.concept},{part:'the common confusion',meaning:profile.mistake},{part:'the deciding question',meaning:'Ask what behaviour you need, then choose the feature whose rules provide that behaviour.'}],
    },
    {
      title: '15 · Learn the common beginner mistake',
      body: `A likely mistake is: ${profile.mistake} It is understandable because a beginner may assume that Python behaves like ordinary written language or another tool they have used. Python follows precise rules instead. Learn what the mistaken code asks Python to do, why that differs from your intention, and what message or result reveals the mismatch.`,
      task: 'Describe the incorrect assumption behind the mistake, not only the incorrect line of code.',
      parts: [{part:'mistaken assumption',meaning:profile.mistake},{part:'actual Python rule',meaning:profile.concept},{part:'evidence',meaning:'Identify the error, unexpected output, or incorrect state that exposes the problem.'}],
    },
    {
      title: '16 · Repair the mistake in the smallest step',
      body: `Debugging is a controlled investigation. First reproduce the problem. Then locate the smallest section responsible. Check the values and assumptions at that point. Make one correction, run the same test again, and confirm that the original requirement is now met. Avoid changing several unrelated lines at once because that hides which change fixed the issue.`,
      task: 'Write a broken version, predict why it fails, make one minimal correction, and explain why the repair works.',
      parts: [{part:'reproduce',meaning:'Run the same input and observe the same problem.'},{part:'isolate',meaning:'Find the statement or assumption responsible.'},{part:'repair',meaning:'Apply the smallest valid correction.'},{part:'verify',meaning:'Repeat the test and confirm the intended behaviour.'}],
    },
    {
      title: '17 · Change one input and observe cause and effect',
      body: `Keep the structure of the example the same and change only one meaningful input. Predict the effect before running it. This is an experiment: one variable changes while the other conditions stay fixed. The comparison helps you discover which part of the result depends on that input.`,
      task: 'Record the original input, replacement input, predicted effect, actual effect, and explanation.',
      parts: [{part:'original input',meaning:'The value used by the original example.'},{part:'new input',meaning:'The one value you deliberately changed.'},{part:'cause and effect',meaning:'Explain why the changed value affects the result in that way.'}],
    },
    {
      title: '18 · Test an ordinary, boundary and unusual case',
      body: `A program that works for one convenient example is not necessarily reliable. Test a normal case, a boundary case, and an unusual or invalid case. Depending on ${topic}, a boundary might involve an empty value, zero, one item, the first or last index, a missing field, an exhausted iterator, or a failed connection. Decide what should happen before running each test.`,
      task: 'Design three tests and state the expected behaviour for each before executing them.',
      parts: [{part:'normal case',meaning:'A typical valid input.'},{part:'boundary case',meaning:'An input at the edge of the allowed range or structure.'},{part:'unusual or invalid case',meaning:'A missing, malformed, unexpected, or unsupported input.'}],
    },
    {
      title: '19 · Understand what can go wrong',
      body: `Think beyond the happy path. What if information is missing? What if a value has the wrong type? What if a collection is empty? What if a file or service is unavailable? What if the input is larger than expected? The relevant risks depend on the lesson, but the habit is universal: identify assumptions and decide how the program should respond when one is false.`,
      task: `List three realistic failure conditions for ${topic} and describe a safe, understandable response to each.`,
      parts: [{part:'assumption',meaning:'Something the code expects to be true.'},{part:'failure condition',meaning:'A situation where that assumption is not true.'},{part:'response',meaning:'A clear way to handle, report, or recover from the condition.'}],
    },
    {
      title: '20 · Choose the right tool for the job',
      body: `Python offers several ways to solve related problems. The best choice depends on what you need: clarity, safety, flexibility, performance, or compatibility with existing code. ${profile.concept} Compare the lesson's approach with a reasonable alternative and explain when each would be appropriate. Do not choose a feature merely because it is shorter.`,
      task: 'Compare the lesson approach with one alternative. State the situation in which you would choose each.',
      parts: [{part:'lesson approach',meaning:profile.concept},{part:'alternative',meaning:'Describe another valid technique for a related problem.'},{part:'trade-off',meaning:'Compare readability, correctness, flexibility, performance, and maintenance where relevant.'}],
    },
    {
      title: '21 · Build a second example from scratch',
      body: `Now leave the original example behind. Create a different situation that uses the same underlying rule. Change the names and values so you are not simply copying. The example should still demonstrate ${topic}. If you cannot create a second example, return to the concept explanation and identify which part is still unclear.`,
      task: `Create a fresh ${topic} example using your own scenario, names, and values. Explain how it demonstrates the same rule.`,
      parts: [{part:'new scenario',meaning:'A different practical situation where the concept is useful.'},{part:'same rule',meaning:profile.concept},{part:'proof',meaning:'Explain which code behaviour demonstrates that the concept works.'}],
    },
    {
      title: '22 · Extend the example with one new requirement',
      body: `Real programs grow when requirements change. Add one small requirement to the example without breaking what already works. Keep the change focused. First state the new requirement, then decide which line or structure must change, implement it, and retest both the old behaviour and the new behaviour.`,
      task: `Extend the example to include this requirement: ${profile.challenge} Preserve the original behaviour and explain what you changed.`,
      parts: [{part:'existing behaviour',meaning:'The behaviour that must continue to work.'},{part:'new requirement',meaning:profile.challenge},{part:'extension',meaning:'The smallest change that adds the requirement.'}],
    },
    {
      title: '23 · Connect the concept to the wider Python language',
      body: `No Python feature exists in isolation. It connects to values, types, expressions, control flow, functions, collections, modules, files, or other systems. ${profile.concept} Identify what this lesson builds on and what later Python work can use it. This connection helps you understand why the concept belongs in the curriculum.`,
      task: 'Name one earlier idea this lesson depends on and one later task that will use this concept.',
      parts: [{part:'foundation',meaning:'The earlier Python knowledge needed to understand this topic.'},{part:'current concept',meaning:profile.concept},{part:'next application',meaning:'A realistic later use of the concept in a larger program.'}],
    },
    {
      title: '24 · Check your understanding with teach-back',
      body: `Imagine you are teaching this topic to a new learner. Explain the problem, the mental model, the vocabulary, the syntax, the execution steps, the result, and one common mistake. Use a new example. If you need to read the original explanation word for word, identify the part you have not yet understood and practise it again.`,
      task: `Teach ${topic} in your own words. Include a fresh example, a prediction, an explanation of the result, and one mistake with its repair.`,
      parts: [{part:'explain',meaning:'Describe the concept in plain language.'},{part:'demonstrate',meaning:'Use a fresh example and explain each important line.'},{part:'verify',meaning:'Predict, run, compare, and explain the result.'},{part:'correct',meaning:'Describe a common mistake and how to repair it.'}],
    },
    {
      title: '25 · Independent mastery challenge',
      body: `You are ready to work independently when you can recognise when ${topic} is useful, explain ${profile.concept}, read and write the syntax, predict behaviour, handle an edge case, and debug a mistake. Complete this final challenge without copying the worked example: ${profile.challenge} Afterward, explain your decisions as if another beginner must maintain your code.`,
      task: `Complete the Harbor challenge: ${profile.challenge} Then write a short explanation of your design, test cases, and one limitation.`,
      parts: [{part:'design',meaning:'Break the challenge into small requirements before coding.'},{part:'implementation',meaning:'Use the concept correctly and keep the code understandable.'},{part:'tests',meaning:'Test a normal case and at least one boundary or unusual case.'},{part:'reflection',meaning:'Explain what works, what could fail, and what you would improve next.'}],
    },
  ];
  const deepDive = teachingPoints.map((point, index) => ({
    title: point.title,
    body: point.body,
    code: profile.code,
    breakdown: point.parts,
    whatPythonDoes: `${profile.explanation} Keep the central rule in mind: ${profile.concept}`,
    tryIt: point.task,
  }));
  // Build the Examples tab from genuinely different source programs.
  // Keep lesson-authored examples first; never repeat the same code under a new title.
  const replaceFirstString = (source: string, replacement: string) =>
    source.replace(/([\"'])([^\"'\n]*)\1/, (_match: string, quote: string) => `${quote}${replacement}${quote}`);
  const replaceFirstNumber = (source: string, replacement: string) =>
    source.replace(/\b\d+(?:\.\d+)?\b/, replacement);
  const hasStringLiteral = /([\"'])([^\"'\n]*)\1/.test(profile.code);
  const changedInputCode = hasStringLiteral
    ? replaceFirstString(profile.code, 'North Dock')
    : replaceFirstNumber(profile.code, '9');
  const boundaryInputCode = hasStringLiteral
    ? replaceFirstString(profile.code, '')
    : replaceFirstNumber(profile.code, '0');
  const exampleCandidates = [
    ...(expanded.examples ?? []).map((item: any, index: number) => ({
      title: item.title || `Lesson example ${index + 1}`,
      code: item.code,
      explanation: item.explanation || guide.why,
      whatPythonDoes: item.whatPythonDoes || guide.whatPythonDoes,
      tryIt: item.tryIt || 'Predict the result, run the code, and explain what happened.',
      outputExplanation: item.outputExplanation || item.explanation || guide.explanation,
      guidedHints: item.guidedHints,
      hint: item.hint,
    })),
    ...(expanded.playgrounds ?? []).map((item: any, index: number) => ({
      title: item.title || `Guided experiment ${index + 1}`,
      code: item.code,
      explanation: item.goal || `Experiment with ${topic} using a different input.`,
      whatPythonDoes: item.notice || profile.explanation,
      tryIt: item.change || 'Change one input, predict the result, and run the program again.',
      outputExplanation: item.notice || profile.explanation,
    })),
    {
      title: 'Topic walkthrough · Core technique',
      code: profile.code,
      explanation: `This worked example focuses directly on ${topic}. ${profile.concept}`,
      whatPythonDoes: profile.explanation,
      tryIt: 'Run the example, then explain every statement in plain language.',
      outputExplanation: profile.explanation,
    },
    ...(changedInputCode && changedInputCode !== profile.code ? [{
      title: 'Change the input · Compare the result',
      code: changedInputCode,
      explanation: `This is a second run of the ${topic} technique with a different input. The code structure stays recognisable, while the changed value lets you isolate cause and effect.`,
      whatPythonDoes: `Python follows the same rule: ${profile.explanation}`,
      tryIt: 'Compare this run with the core example. Identify exactly which value changed and what that changed in the result.',
      outputExplanation: 'The result changes because the input changed; the underlying Python rule remains the same.',
    }] : []),
    ...(boundaryInputCode && boundaryInputCode !== profile.code && boundaryInputCode !== changedInputCode ? [{
      title: 'Boundary test · Try an unusual value',
      code: boundaryInputCode,
      explanation: `A beginner should also test an edge value when learning ${topic}. This version uses a minimal or empty value to reveal assumptions in the example.`,
      whatPythonDoes: `Python applies the same language rules to this boundary input. Observe whether the result is valid, empty, or raises an error, then explain why.`,
      tryIt: 'Predict the result before running. If Python raises an error, read the error and explain which assumption was not satisfied.',
      outputExplanation: `Boundary testing helps reveal where ${topic} needs validation or a deliberate empty-case rule.`,
    }] : []),
  ];
  const seenExampleCode = new Set<string>();
  const examples = exampleCandidates
    .filter((item: any) => typeof item.code === 'string' && item.code.trim().length > 0)
    .filter((item: any) => {
      const normalisedCode = item.code.replace(/\r\n/g, '\n').trim();
      if (seenExampleCode.has(normalisedCode)) return false;
      seenExampleCode.add(normalisedCode);
      return true;
    })
    .map((item: any, index: number) => ({
      ...item,
      title: item.title || `Worked example ${index + 1}`,
    }));
  // Every lesson receives a complete set of 20 worked examples. Existing
  // authored examples stay first. The additional entries are controlled,
  // topic-focused test cases built from that lesson's own core program.
  // Each case changes the data or adds an observable check; none is a title-only duplicate.
  const exampleCaseSpecs = Array.from({ length: 20 }, (_unused, index) => ({
    title: `Input variation ${String(index + 1).padStart(2, '0')}`,
    note: `This is test variation ${index + 1}. Compare its result with the core example and explain what changed in the input and what stayed the same in the Python rule.`,
  }));
  const replaceFirstDataLiteral = (source: string, caseIndex: number) => {
    const lines = source.split('\n');
    const plainString = /(?<![fF])(["'])([^"'\n]*)\1/;
    for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
      if (lines[lineIndex].trim().startsWith('#')) continue;
      const match = plainString.exec(lines[lineIndex]);
      if (match) {
        const stringValues = ['Harbor', 'North Dock', 'A', '', 'Northern Harbor Operations', 'South Dock', 'Warehouse 7', 'Aurora', 'Final Check', 'Mira', 'Dev', 'East Dock', 'West Dock', 'Dock-42', 'Night Shift', 'Research Vessel', 'Port 3', 'Crew Ready', 'Harbor Console', 'Launch Complete'];
        const replacement = stringValues[caseIndex % stringValues.length];
        lines[lineIndex] = lines[lineIndex].replace(plainString, (_whole: string, quote: string) => `${quote}${replacement}${quote}`);
        return lines.join('\n');
      }
    }
    const numericValues = ['0', '1', '2', '3', '5', '7', '9', '10', '12', '18', '25', '42', '64', '100', '-1', '-3', '0.5', '2.5', '1000', '9999'];
    for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
      if (lines[lineIndex].trim().startsWith('#')) continue;
      if (/\b-?\d+(?:\.\d+)?\b/.test(lines[lineIndex])) {
        lines[lineIndex] = lines[lineIndex].replace(/\b-?\d+(?:\.\d+)?\b/, numericValues[caseIndex % numericValues.length]);
        return lines.join('\n');
      }
    }
    return source;
  };
  const addCaseObservation = (source: string, index: number) => {
    const marker = `\n\n# Case ${index + 1}: inspect this result`;
    if (source.includes(marker)) return source;
    return `${source}${marker}\nprint("Case ${index + 1} complete")`;
  };
  const exampleCodes = new Set(examples.map((item: any) => String(item.code ?? '').replace(/\r\n/g, '\n').trim()));
  for (let caseIndex = 0; examples.length < 20 && caseIndex < exampleCaseSpecs.length; caseIndex += 1) {
    const spec = exampleCaseSpecs[caseIndex];
    const sourceVariant = replaceFirstDataLiteral(profile.code, caseIndex);
    const code = addCaseObservation(sourceVariant, caseIndex);
    const normalised = code.replace(/\r\n/g, '\n').trim();
    if (!normalised || exampleCodes.has(normalised)) continue;
    exampleCodes.add(normalised);
    examples.push({
      title: `${String(examples.length + 1).padStart(2, '0')} · ${spec.title}`,
      code,
      explanation: `This is a focused test case for ${topic}. ${spec.note} The underlying lesson rule remains: ${profile.concept}`,
      whatPythonDoes: `${profile.explanation} In this case, inspect how the changed input affects the values and the result.`,
      tryIt: `Predict the result before running the code. Compare it with the core example, identify the changed input, and explain whether the program needs an additional validation rule.`,
      outputExplanation: `${spec.note} Explain which output or state change is caused by the input and which behaviour comes from the Python feature itself.`,
    });
  }
  // Some lessons have no replaceable literal (for example, a pure syntax sketch).
  // Add distinct executable observation wrappers around the lesson's own code
  // rather than duplicating a card with a different heading.
  const fallbackCases = [
    ['Trace the program', `print("BEGIN TRACE")\n${profile.code}\nprint("END TRACE")`],
    ['Run it twice', `${profile.code}\nprint("--- second run ---")\n${profile.code}`],
    ['Record the program state', `${profile.code}\nprint("Program state inspected")`],
    ['Add a deliberate checkpoint', `print("Checkpoint: before")\n${profile.code}\nprint("Checkpoint: after")`],
  ];
  for (const [label, code] of fallbackCases) {
    if (examples.length >= 20) break;
    const normalised = code.replace(/\r\n/g, '\n').trim();
    if (!normalised || exampleCodes.has(normalised)) continue;
    exampleCodes.add(normalised);
    examples.push({
      title: `${String(examples.length + 1).padStart(2, '0')} · ${label}`,
      code,
      explanation: `Use this ${topic} walkthrough to observe the execution boundary and relate the result to the lesson's central rule: ${profile.concept}`,
      whatPythonDoes: profile.explanation,
      tryIt: 'Predict the output, run the code, and explain what each checkpoint tells you about execution.',
      outputExplanation: 'Separate the output produced by the lesson code from the additional checkpoint messages.',
    });
  }
  const exerciseTitles = ['01 · Explain the idea','02 · Define the vocabulary','03 · Read the code','04 · Predict the behaviour','05 · Reproduce the example','06 · Change one input','07 · Build a second case','08 · Handle a boundary','09 · Diagnose the common mistake','10 · Repair the program','11 · Compare two approaches','12 · Extend the example','13 · Design three tests','14 · Solve the Harbor challenge','15 · Teach it back'];
  const exercisePrompts = [
    `Explain ${topic} to a person who has never programmed. Include the problem it solves.`,
    `Define these terms in everyday language: ${profile.terms}. Give a small example for each.`,
    `Annotate the topic-specific code line by line. Explain the purpose of each statement and important symbol.`,
    `Predict the output or final state of the topic-specific example. Show the intermediate steps that lead to your prediction.`,
    `Write the topic-specific example yourself without copying it. Use different names and values, then explain why it demonstrates the same rule.`,
    `Change one input in the topic-specific example. Record the original value, replacement value and predicted effect before running it.`,
    `Create a second realistic example of ${topic}. Explain which rule remains the same and which data is different.`,
    `Design a boundary or unusual case for ${topic}. Predict the behaviour and explain how the program should handle it.`,
    `Explain this common mistake: ${profile.mistake} Show why it is wrong and what a beginner might misunderstand.`,
    `Write a corrected version of an example that contains the mistake described above. Explain the smallest change that fixes it.`,
    `Compare the lesson's approach with one alternative. Discuss readability, correctness, performance or maintainability where relevant.`,
    `Extend the example with one additional requirement that naturally belongs to ${topic}. Preserve the original behaviour.`,
    `Design three tests for ${topic}: a normal case, a boundary case and an invalid or unusual case. State the expected behaviour of each.`,
    profile.challenge,
    `Teach ${topic} back to a complete beginner. Explain the problem, terms, syntax, execution, result, common mistake and a new example.`,
  ];
  const exercises = exerciseTitles.map((title:string,i:number)=>({title,prompt:exercisePrompts[i],hint:i===0?'Start with the real-world problem, then explain how the Python feature helps.':i===1?`Use these terms as your vocabulary list: ${profile.terms}.`:'Break the task into small steps. Use the worked example only as a guide; choose your own values and explain your reasoning.',expected:i===13?profile.challenge:`A correct response demonstrates ${focus} accurately and explains the reasoning, not only the final code.`,starterCode:i>=2&&i<=11?`${profile.code}\n\n# Make your change or add your solution below\n`:'# Write your plan and solution below\n',points:i<5?5:10,guidedHints:[i===13?profile.challenge:`First identify the exact requirement for ${topic}.`,profile.explanation,'Run a small test, compare the actual result with your prediction, and explain any difference.'],correctExplanation:`A strong answer shows that you understand ${focus}. ${profile.explanation}`,incorrectExplanation:`Revisit the lesson's core rule: ${profile.concept} Common mistake to avoid: ${profile.mistake}`}));
  const terms = profile.terms.split(', ').map((term:string)=>({term,meaning:`A key term in this lesson's ${topic} topic. ${profile.concept}`}));
  return {...expanded, opening:`Welcome to Lesson ${lessonNumber}. Today we are learning ${topic} from the beginning. ${profile.analogy} ${profile.concept} You do not need prior knowledge of this topic. We will define the words, read the code, trace what Python does, test a changed input and practise fixing a common mistake.`, deepDive, examples, keyTerms:terms, lineByLine:profile.code.split('\n').filter((line:string)=>line.trim()).map((line:string,i:number)=>({line:i+1,code:line,explanation:`Line ${i+1}: ${line.trim().startsWith('#')?'This comment is for the human reader; Python ignores it.':`This statement is part of the ${topic} example. ${profile.explanation}`} Read the names, values and punctuation carefully.`})), additionalExercises:exercises, exercises, lessonCheckpoint:{title:'Before you move on',checks:[`I can explain ${topic} without repeating a memorised definition.`,`I can define the terms: ${profile.terms}.`,'I can read and explain the topic-specific code line by line.','I can predict the behaviour before running the code.','I can test a boundary case and explain the result.',`I can recognise and repair this mistake: ${profile.mistake}`,`I can solve a new problem: ${profile.challenge}`]}, nextIdea:`You have practised ${topic}. Before moving on, make sure you can explain the concept, trace the example and solve the Harbor challenge independently.`};
};

const completeFirstLessonDepth = (guide: TeachingGuide): TeachingGuide => {
  const additions = [
    {title:'11 · Source code is the instruction, output is the result',body:'The code you write and the text you see after running it are two different things. Source code is the instruction supplied to Python. Output is what the program displays after Python executes that instruction. Do not copy output into the editor when the task asks you to write code. Learn to identify which text belongs in the editor and which text belongs in the console.',code:'print("Harbor online")',breakdown:[{part:'source code',meaning:'print("Harbor online") is the instruction written by the programmer.'},{part:'output',meaning:'Harbor online is the visible result after the instruction runs.'}],whatPythonDoes:'Python evaluates the string, calls print, and writes the text to the console. The quotation marks are part of the source syntax and do not appear in the displayed output.',tryIt:'Write one print statement. Before running it, label the source code and predict the output separately.'},
    {title:'12 · Understand Python as the instruction follower',body:'A computer does not guess what you meant. Python follows the exact instructions it can understand. If you want a message displayed, you must write an instruction such as print(...). If you write an incomplete instruction, Python cannot safely guess the missing part. This is why spelling, punctuation, and structure matter.',code:'print("Start")\nprint("Finish")',breakdown:[{part:'first instruction',meaning:'Ask Python to display Start.'},{part:'second instruction',meaning:'After the first statement finishes, ask Python to display Finish.'}],whatPythonDoes:'Python executes each complete statement according to the language rules and displays the two messages in order.',tryIt:'Change the order of the two statements and predict how the visible result changes.'},
    {title:'13 · Learn why print() has parentheses',body:'print is the name of a built-in function. Parentheses are used to call that function. The information placed between the parentheses is passed to print so it knows what to display. The parentheses are not decoration and are not optional in an ordinary function call.',code:'print("Dock ready")',breakdown:[{part:'print',meaning:'The built-in function being called.'},{part:'(',meaning:'Begins the function call and the arguments area.'},{part:'"Dock ready"',meaning:'The string value passed to the function.'},{part:')',meaning:'Closes the function call.'}],whatPythonDoes:'Python recognises a function call, evaluates its argument, and passes the resulting string to print.',tryIt:'Point to the function name, opening parenthesis, argument, and closing parenthesis in your own print statement.'},
    {title:'14 · Understand quotation marks as text boundaries',body:'Quotation marks tell Python where a string of text begins and ends. The quotation marks are syntax markers; they are not normally part of the string value itself. A matching pair is required. You can use single or double quotation marks, but the opening and closing marks must match.',code:'print("Harbor")\nprint(\'Console\')',breakdown:[{part:'double-quoted string',meaning:'The text Harbor is enclosed in matching double quotation marks.'},{part:'single-quoted string',meaning:'The text Console is enclosed in matching single quotation marks.'}],whatPythonDoes:'Python creates two string values and print displays their characters without the surrounding quote markers.',tryIt:'Write the same short message once with single quotes and once with double quotes. Explain why both are valid.'},
    {title:'15 · Distinguish a number from text that looks like a number',body:'The value 42 and the value "42" may look similar when displayed, but they are different types. The first is an integer that can take part in arithmetic. The second is a string containing two characters. Python chooses operations based on the types of the values, not only on how they look.',code:'print(42 + 1)\nprint("42" + "1")',breakdown:[{part:'42 + 1',meaning:'Adds two integer values and produces 43.'},{part:'"42" + "1"',meaning:'Joins two strings and produces the text 421.'}],whatPythonDoes:'Python applies numeric addition to integers and string concatenation to strings.',tryIt:'Predict the results of 5 + 2 and "5" + "2". Explain the difference before running them.'},
    {title:'16 · Learn what an expression is',body:'An expression is a piece of code that Python can evaluate to produce a value. A number on its own is an expression. An addition such as 4 + 3 is also an expression. A function call can be an expression too. Expressions can be placed inside print() so the calculated value is displayed.',code:'print(4 + 3)\nprint(10 * 2)',breakdown:[{part:'4 + 3',meaning:'An arithmetic expression that evaluates to 7.'},{part:'10 * 2',meaning:'An arithmetic expression that evaluates to 20.'}],whatPythonDoes:'Python evaluates each arithmetic expression first, then passes the resulting number to print.',tryIt:'Write three arithmetic expressions and predict each result before using print to display it.'},
    {title:'17 · Meet the basic arithmetic operators',body:'Python uses symbols called operators to perform calculations. The plus sign adds, the minus sign subtracts, the asterisk multiplies, and the forward slash divides. The values on either side of an operator are called operands. Read the whole expression before predicting its result.',code:'print(8 + 2)\nprint(8 - 2)\nprint(8 * 2)\nprint(8 / 2)',breakdown:[{part:'+',meaning:'Addition: combine numeric values.'},{part:'-',meaning:'Subtraction: find the difference.'},{part:'*',meaning:'Multiplication: multiply the values.'},{part:'/',meaning:'Division: divide the left value by the right value.'}],whatPythonDoes:'Python applies the operation represented by each operator. The division operator / produces a floating-point result, even when the answer is mathematically whole.',tryIt:'Change one operand in each expression and calculate the new answer before running the code.'},
    {title:'18 · Understand why calculation order matters',body:'When an expression contains more than one operator, Python follows precedence rules. Multiplication and division are evaluated before addition and subtraction. Parentheses can make a different part happen first. Use parentheses when they make your intention clearer, even when you already know the precedence rule.',code:'print(2 + 3 * 4)\nprint((2 + 3) * 4)',breakdown:[{part:'2 + 3 * 4',meaning:'Multiplication happens first: 3 * 4 is 12, then 2 is added, giving 14.'},{part:'(2 + 3) * 4',meaning:'Parentheses make the addition happen first: 2 + 3 is 5, then 5 * 4 gives 20.'}],whatPythonDoes:'Python evaluates the expression according to operator precedence and parentheses, so the two expressions produce different values.',tryIt:'Predict both expressions and explain exactly which operation happens first in each.'},
    {title:'19 · Understand why spaces improve readability',body:'Python often allows spaces around operators without changing the result. Those spaces make code easier for people to read. Compare 8+2 with 8 + 2: both are valid arithmetic expressions, but the second is easier to scan. Readability matters because programs are read and changed many times.',code:'total = 8 + 2\nprint(total)',breakdown:[{part:'8 + 2',meaning:'Spaces separate the values and operator visually.'},{part:'total',meaning:'A name that makes the calculated value easier to refer to.'}],whatPythonDoes:'Python ignores the optional spaces around the arithmetic operator and evaluates the expression normally.',tryIt:'Format a few arithmetic expressions with clear spaces and explain how that helps you inspect them.'},
    {title:'20 · Learn how comments help the human reader',body:'A comment is a note for a person reading the program. In Python, a comment begins with the hash symbol #. Python ignores the comment when executing the program. Comments should explain intent or a non-obvious decision rather than repeat what the code already says.',code:'# Show the current system status\nprint("ONLINE")',breakdown:[{part:'#',meaning:'Marks the beginning of a comment on this line.'},{part:'comment text',meaning:'A human-readable note that Python does not execute.'},{part:'print statement',meaning:'The actual instruction that produces output.'}],whatPythonDoes:'Python skips the comment and executes the print statement, so only ONLINE appears in the output.',tryIt:'Add a useful comment above a print statement and confirm that the comment itself does not appear in the console.'},
    {title:'21 · Understand why Python cares about spelling and capitalisation',body:'Python is case-sensitive. That means uppercase and lowercase letters can make names different. Built-in names and Boolean values must be written with the correct spelling and capitalisation. A small spelling difference can cause Python to look for a name that does not exist.',code:'print(True)\nprint(False)',breakdown:[{part:'True',meaning:'The Boolean value representing true; the first letter is uppercase.'},{part:'False',meaning:'The Boolean value representing false; the first letter is uppercase.'}],whatPythonDoes:'Python recognises the correctly capitalised Boolean literals and displays their values.',tryIt:'Write True and False correctly, then intentionally change their capitalisation and explain the resulting error.'},
    {title:'22 · Read an error as a clue',body:'An error message tells you that Python could not complete what you asked it to do. At this stage, focus on simple syntax problems: an unclosed quotation mark, a missing parenthesis, or misspelled syntax. Read the final part of the message, inspect the indicated line, and compare the code with the intended complete instruction.',code:'print("Harbor ready)',breakdown:[{part:'opening quotation mark',meaning:'Begins a string value.'},{part:'missing closing quotation mark',meaning:'Leaves the string unfinished, so Python cannot parse the statement correctly.'}],whatPythonDoes:'Python detects that the string is not properly closed and reports a syntax error instead of executing the incomplete statement.',tryIt:'Repair the missing quote. Then remove a closing parenthesis, observe the different problem, and repair that too.'},
    {title:'23 · Build the habit of changing one thing at a time',body:'When experimenting, change one part of the code and keep the rest the same. If you change the message, operator, values, and statement order all at once, it becomes difficult to know why the result changed. Controlled experiments make programming easier to understand and debugging more reliable.',code:'print("Harbor")\nprint("Console")',breakdown:[{part:'original program',meaning:'The starting point for the experiment.'},{part:'single change',meaning:'One deliberate edit, such as changing Console to Dock.'},{part:'comparison',meaning:'Compare the new output with the original output.'}],whatPythonDoes:'Python executes the edited instructions. The changed output can be linked directly to the one changed string.',tryIt:'Change only one word, predict the result, run it, and write what changed.'},
    {title:'24 · Use the complete learning cycle',body:'A strong beginner learning routine is Understand → Predict → Run → Observe → Explain → Change one thing → Test again. Understanding gives you a reason to write code. Prediction checks your mental model. Running provides evidence. Explanation turns the result into knowledge. Repeating the cycle helps you learn rules instead of memorising isolated answers.',code:'print("3" + "4")\nprint(3 + 4)',breakdown:[{part:'understand',meaning:'Recognise that one expression joins text and the other adds numbers.'},{part:'predict',meaning:'Write the expected result for both lines.'},{part:'run and explain',meaning:'Compare the output and explain it using the difference in value types.'}],whatPythonDoes:'Python concatenates the strings in the first expression and adds the integers in the second expression.',tryIt:'Use all seven stages on a tiny program of your own and keep a written record of the prediction and result.'},
    {title:'25 · Prove that you can work independently',body:'You have understood this first lesson when you can write a complete print statement, distinguish text from numbers, use basic arithmetic, predict operator order, add a comment, and repair a simple syntax mistake. Do not judge your progress by how quickly you type. Judge it by whether you can explain what each part does and predict the result before running it.',code:'message = "Harbor online"\nprint(message)\nprint(6 * 7)',breakdown:[{part:'message assignment',meaning:'Stores the string value under a readable name.'},{part:'print(message)',meaning:'Displays the value referred to by the name.'},{part:'6 * 7',meaning:'Evaluates multiplication and displays the result.'}],whatPythonDoes:'Python binds the name message to the string, displays that string, evaluates 6 * 7, and displays 42.',tryIt:'Write a three-line program of your own using a name, a message, and one arithmetic expression. Explain every line without looking at the guide.'},
  ];
  return {...guide, deepDive:[...(guide.deepDive ?? []), ...additions]};
};


/**
 * Additional coverage mapped from the user's 30 Days of Python curriculum index.
 * These are original explanations and activities aligned to the listed topics;
 * the index supplied topic names, not lesson prose or source code.
 */
const thirtyDayCoverage: Record<number, Array<{title:string; body:string; task:string; parts:Array<{part:string;meaning:string}>}>> = {
  1: [{title:'30 Days of Python · Day 01 — Introduction and the learning workflow',body:'Python is a programming language: a set of rules for writing instructions that an interpreter can execute. A program is not magic and the computer does not infer missing intentions. You write a complete instruction, Python reads it, and the result appears as output or a changed program state. Start with a tiny instruction, predict what it should do, run it, compare the result, and explain the difference. This predict–run–observe–explain cycle is the foundation for every later topic.',task:'Write a tiny program with two print calls. Before running it, write the exact output you expect. Run it, compare the result, and explain the order.',parts:[{part:'source code',meaning:'The instructions you write in the editor.'},{part:'interpreter',meaning:'The Python program that reads and executes your instructions.'},{part:'execution',meaning:'The process of carrying out the instructions in order.'},{part:'output',meaning:'Information the running program displays or produces.'}]}],
  2: [{title:'30 Days of Python · Day 02 — Variables and built-in functions',body:'A variable is a name that refers to an object. The equals sign in an assignment statement binds the name on the left to the value produced on the right; it does not mean mathematical equality. Built-in functions are ready-to-use operations provided by Python, such as print(), type(), len(), int(), float() and str(). A function call uses parentheses, and the values inside them are arguments. Learn what each function returns or displays before combining several calls.',task:'Create a name for a quantity, display its type with type(), count the characters in a text value with len(), and convert a numeric string with int(). Explain which calls return values and which display output.',parts:[{part:'name',meaning:'A readable identifier that refers to an object.'},{part:'assignment',meaning:'The act of binding a name to the result on the right-hand side.'},{part:'built-in function',meaning:'A function available without importing an external package.'},{part:'return value',meaning:'The result a function gives back to the code that called it.'}]}],
  4: [{title:'30 Days of Python · Day 03 — Operators',body:'Operators tell Python how to combine or compare values. Arithmetic operators calculate; comparison operators produce True or False; logical operators combine Boolean conditions; assignment operators bind or update names. The values an operator works on are its operands. Expressions are evaluated according to precedence and parentheses. Do not memorise a final answer: identify each operand, identify the operator, then trace the order of evaluation.',task:'Build a small fare calculator using addition, multiplication, a comparison and an and condition. Predict every intermediate value before running it.',parts:[{part:'arithmetic operator',meaning:'Performs a calculation such as +, -, * or /.'},{part:'comparison operator',meaning:'Compares values using ==, !=, <, >, <= or >=.'},{part:'logical operator',meaning:'Combines conditions using and, or or not.'},{part:'precedence',meaning:'The rules that determine which operation is evaluated first.'}]}],
  5: [{title:'30 Days of Python · Day 04 — Strings',body:'A string is an ordered sequence of characters. Each character has an index, beginning at zero; negative indexes count from the end. A slice selects a range and excludes its stop position. Strings are immutable, which means an individual character cannot be replaced in place. String methods such as lower(), strip(), replace() and split() produce useful results, while f-strings insert values into readable text.',task:'Take a full name, remove surrounding whitespace, normalise its case, extract the first character, and create a greeting with an f-string. Explain why the original string is not modified in place.',parts:[{part:'index',meaning:'A position used to retrieve one character.'},{part:'slice',meaning:'A selected range of characters; the stop index is excluded.'},{part:'immutable',meaning:'An object whose contents cannot be changed in place.'},{part:'f-string',meaning:'A formatted string literal that evaluates expressions inside braces.'}]}],
  6: [{title:'30 Days of Python · Day 05 — Lists',body:'A list is an ordered, mutable collection. It is useful when you need to keep several values together and later add, remove, replace, sort or inspect them. Each item has an index, starting at zero. Lists can contain values of different types, although a list with one clear purpose is usually easier to work with. Assignment can create another name for the same list, so use copy() or slicing when you need an independent shallow copy.',task:'Build a task list, read and update items by index, append a new task, remove a completed task, and demonstrate the difference between an alias and an independent shallow copy.',parts:[{part:'element',meaning:'One value stored inside the list.'},{part:'index',meaning:'The zero-based position used to retrieve or replace an element.'},{part:'mutation',meaning:'Changing the contents of an existing list.'},{part:'shallow copy',meaning:'A new outer list that still refers to the same nested objects.'}]},{title:'30 Days of Python · Day 13 — List comprehensions',body:'A list comprehension builds a new list from an iterable in one expression. Its basic shape is [expression for item in iterable]. The for part chooses each source item, and the expression determines what value is placed in the result. An optional if clause filters items. Read the comprehension in the same order Python processes it: take an item, evaluate the condition if present, calculate the output expression, and append that result to the new list. A comprehension does not modify the original list unless the expression itself deliberately mutates something.',task:'Starting with a list of numbers, create a list of their squares and a second list containing only even numbers. Write a normal loop version first, then translate it into a comprehension and explain each clause.',parts:[{part:'source iterable',meaning:'The collection or sequence that supplies the original items.'},{part:'loop variable',meaning:'The temporary name that refers to the current item.'},{part:'expression',meaning:'The value calculated and placed into the new list.'},{part:'filter clause',meaning:'The optional if condition that decides whether the current item is included.'}]}],
  7: [{title:'30 Days of Python · Day 06 — Tuples',body:'A tuple is an ordered collection whose positions cannot be reassigned after creation. Tuples are useful for fixed groups of related values, such as coordinates or a function returning several results. Tuple packing collects values into a tuple; unpacking assigns its positions to individual names. A one-item tuple needs a trailing comma, because parentheses alone can simply group an expression.',task:'Represent a location as a two-value tuple, unpack it into x and y, and return two values from a small function. Explain when a list would be a better choice.',parts:[{part:'packing',meaning:'Combining multiple values into one tuple.'},{part:'unpacking',meaning:'Assigning tuple elements to separate names.'},{part:'immutability',meaning:'The tuple positions cannot be reassigned after creation.'},{part:'singleton tuple',meaning:'A one-element tuple written with a trailing comma.'}]}],
  8: [{title:'30 Days of Python · Day 07 — Sets',body:'A set stores distinct hashable values and is designed for uniqueness and membership operations. Adding a duplicate does not create a second copy. Sets are not positional sequences, so do not rely on an item appearing at a particular index or in a particular display order. Union combines membership, intersection finds shared members, and difference finds members present in one set but not the other.',task:'Compare two groups of registered learners. Display everyone who appears in either group, learners who appear in both, and learners unique to the first group.',parts:[{part:'unique element',meaning:'A value appears only once in a set.'},{part:'membership',meaning:'Checking whether a value is present with in.'},{part:'union',meaning:'All distinct elements from either set.'},{part:'intersection',meaning:'Only elements shared by both sets.'}]}],
  9: [{title:'30 Days of Python · Day 08 — Dictionaries',body:'A dictionary stores associations between keys and values. A key is a label used to retrieve its corresponding value, so a dictionary models records more clearly than relying on positional indexes. Keys must be unique and hashable. Use square brackets when a key is required, get() when a missing key should have a fallback, items() to loop over key/value pairs, and nested dictionaries when a value itself contains structured fields.',task:'Create a learner record with a name, course and nested progress information. Read an optional field safely with get(), update the progress, and loop over the fields.',parts:[{part:'key',meaning:'The unique lookup label in a dictionary.'},{part:'value',meaning:'The information associated with a key.'},{part:'get()',meaning:'A lookup method that can return a fallback when a key is absent.'},{part:'items()',meaning:'An iterable view of key/value pairs.'}]}],
  10: [{title:'30 Days of Python · Day 09 — Conditionals',body:'A conditional lets a program choose a path. Python evaluates an if condition as true or false and runs the indented block only when the condition is true. elif adds another condition to check when earlier conditions failed; else provides the fallback path. Truthiness allows some values to act as conditions, but explicit comparisons can make beginner code easier to understand. Test the exact boundary values, not only ordinary examples.',task:'Create an eligibility check with at least three outcomes. Test values below, exactly at, and above each threshold, and explain which branch runs.',parts:[{part:'condition',meaning:'An expression whose truth value controls a decision.'},{part:'branch',meaning:'One possible block of code selected by a conditional.'},{part:'elif',meaning:'An additional condition checked only if earlier branches did not match.'},{part:'truthiness',meaning:'The rule that determines whether a value behaves as true or false in a condition.'}]}],
  11: [{title:'30 Days of Python · Day 10 — Loops',body:'A loop repeats instructions. A for loop visits items supplied by an iterable; a while loop repeats as long as its condition remains true. range() produces a sequence of integers useful for counted repetition, and its stop value is excluded. break exits a loop, continue skips to the next iteration, and a loop variable changes as Python moves through the work. Always make sure a while loop can eventually stop.',task:'Loop over a list of scores, count passing results, skip a missing score, and stop early if a sentinel value appears. Trace the loop variable on every iteration.',parts:[{part:'iteration',meaning:'One pass through the loop body.'},{part:'range()',meaning:'A range object representing a sequence of integers.'},{part:'break',meaning:'Immediately exits the nearest loop.'},{part:'continue',meaning:'Skips the remaining body and proceeds to the next iteration.'}]}],
  12: [{title:'30 Days of Python · Day 11 — Functions',body:'A function is a named, reusable block of instructions. The def statement defines it; parameters are the names in its definition; arguments are the actual values supplied when it is called. return sends a result back to the caller, while print only displays information. A default parameter provides a value when the caller omits that argument. Local names belong to the function call and are not automatically available outside it.',task:'Write a function that calculates a discounted price. Give one parameter a default value, return the calculated amount, and call the function with and without the optional argument.',parts:[{part:'definition',meaning:'The code that creates a function.'},{part:'parameter',meaning:'A named input slot in a function definition.'},{part:'argument',meaning:'The actual value supplied to a function call.'},{part:'return',meaning:'Sends a result to the caller and ends that function call.'}]}],
  14: [{title:'30 Days of Python · Day 14 — Higher-order functions',body:'A higher-order function either accepts another function as an argument or returns a function. Functions are objects in Python, so they can be stored in variables and passed around without immediately calling them. lambda creates a small anonymous function. map applies a function to each item, filter keeps items whose test is true, and reduce combines items into one accumulated result. These tools are useful, but a clear loop is often easier for beginners and maintainers to read.',task:'Use a named function and then a lambda to transform a list of prices. Use filter to keep values above a threshold and explain the difference between passing a function and calling it.',parts:[{part:'first-class function',meaning:'A function can be stored, passed as an argument, and returned like other objects.'},{part:'lambda',meaning:'A compact expression that creates a function.'},{part:'map()',meaning:'Applies a function to each item in an iterable.'},{part:'filter()',meaning:'Keeps items for which a predicate function returns true.'}]}],
  15: [{title:'30 Days of Python · Day 12 — Modules and imports',body:'A module is a Python file that can define reusable names such as functions, classes and constants. import makes a module namespace available to your code. You can import a module, import selected names, or use an alias. A package groups related modules. Prefer explicit imports and understand where a name comes from; avoid accidentally shadowing a standard-library module with a file of the same name.',task:'Create a small utility module with one conversion function and one constant. Import the module from another file and call the function through its module name.',parts:[{part:'module',meaning:'A Python file containing reusable definitions.'},{part:'import',meaning:'Makes a module or selected names available to the current file.'},{part:'namespace',meaning:'The mapping that connects names to the objects they refer to.'},{part:'package',meaning:'A way to organise related modules into a larger unit.'}]}],
  16: [
    {title:'30 Days of Python · Day 20 — Python package management',body:'A package manager helps you install, inspect, update and remove reusable Python libraries. pip is the standard package installer most Python learners encounter first, and PyPI is the public index from which many packages are downloaded. A package is reusable code distributed for installation; a module is a unit of Python code that can be imported. Use python -m pip rather than an unqualified pip command when you want to make sure the installer belongs to the Python interpreter you are using. Common commands include python -m pip install requests, python -m pip show requests, python -m pip list, and python -m pip uninstall requests. A requirements.txt file records project dependencies so another environment can install the same set. Installing a package changes the selected environment, which is why package management and virtual environments belong together.',task:'In a project environment, install one small library, inspect its installed version, import it in a Python file, record the dependency in requirements.txt, and explain why running python -m pip uses the selected interpreter. Then describe how you would remove the package safely.',parts:[{part:'package manager',meaning:'A tool that installs, updates, inspects and removes reusable software packages.'},{part:'pip',meaning:'The commonly used Python package installer.'},{part:'PyPI',meaning:'The Python Package Index, a repository from which pip can obtain many packages.'},{part:'requirements.txt',meaning:'A text file listing project dependencies that can be installed together.'}]},
    {title:'30 Days of Python · Day 23 — Virtual environments',body:'A virtual environment is an isolated Python environment created for one project. It keeps that project’s installed packages separate from packages used by other projects, so different projects can depend on different versions without constantly changing one shared installation. Create one from the project folder with python -m venv .venv. In Windows PowerShell, activate it with .venv\\Scripts\\Activate.ps1; in Windows Command Prompt, use .venv\\Scripts\\activate.bat; on macOS or Linux, use source .venv/bin/activate. When it is active, python and python -m pip refer to the environment. Use deactivate to leave it, add .venv/ to .gitignore so the environment folder is not committed, and recreate it on another machine from the project dependency list. The environment is not a second copy of your project and it is not a replacement for Python itself; it is an isolated place for that project’s interpreter context and installed packages.',task:'Create a project folder, create its .venv environment, activate it using the command for your operating system, install one dependency, verify that the package is visible inside the environment, deactivate it, and explain what changes when you activate it again.',parts:[{part:'virtual environment',meaning:'An isolated Python environment that keeps one project’s packages separate from other projects.'},{part:'activation',meaning:'A shell operation that makes the environment’s Python and package tools the default commands for that terminal session.'},{part:'deactivate',meaning:'The command that leaves the currently active virtual environment.'},{part:'.gitignore',meaning:'A file that tells Git which generated or local files, such as .venv/, should not be tracked.'}]}
  ],
  17: [{title:'30 Days of Python · Day 15 — Python type errors',body:'A type error happens when an operation receives a value of a type it cannot use. For example, adding an integer to a string is not the same as converting the string to an integer first. Learn to inspect values with type(), read the operation named in the traceback, and decide whether the program should convert, validate or reject the input. Do not convert blindly: validate that the input represents the kind of value the program expects.',task:'Trigger a TypeError by combining incompatible values. Repair it by making the intended conversion explicit, then add a validation step for invalid text.',parts:[{part:'type',meaning:'The category of an object, which determines supported operations.'},{part:'TypeError',meaning:'An exception raised when an operation is applied to an unsuitable type.'},{part:'conversion',meaning:'Creating a value of another type, such as int("12").'},{part:'validation',meaning:'Checking whether input meets the program’s requirements.'}]}],
  18: [{title:'30 Days of Python · Day 17 — Exception handling',body:'An exception is an object that reports an error or unusual condition during execution. Without handling, an exception can stop the current operation and propagate to its caller. Put risky operations inside try, catch only the exceptions you can respond to in except, use else for work that should happen only when no exception occurred, and use finally for cleanup that must run either way. Raising an exception is how your own code reports invalid or impossible operations.',task:'Ask for a number and convert it safely. Handle invalid input with a useful message, keep the successful calculation in the correct branch, and explain when finally is appropriate.',parts:[{part:'try',meaning:'The block containing code that may raise an exception.'},{part:'except',meaning:'The block that handles a matching exception.'},{part:'else',meaning:'Runs when the try block completes without an exception.'},{part:'finally',meaning:'Runs during cleanup whether an exception occurred or not.'}]}],
  20: [{title:'30 Days of Python · Day 16 — Date and time',body:'Dates and times represent calendar and clock information, not ordinary text. Python’s datetime module provides date, time, datetime and timedelta objects. Parse text into a date or datetime when you need to calculate with it; format an object into text when you need to display it. Be careful with time zones: a naive datetime has no timezone information, while an aware datetime identifies its timezone context.',task:'Create a date, add a seven-day timedelta, compare it with another date, and format the result for display. Explain why a date string should not be compared as though it were a date object.',parts:[{part:'date',meaning:'A calendar day without a time of day.'},{part:'datetime',meaning:'A date combined with a time.'},{part:'timedelta',meaning:'A duration that can be added to or subtracted from dates and times.'},{part:'timezone-aware',meaning:'A datetime associated with timezone information.'}]}],
  27: [{title:'30 Days of Python · Day 18 — Regular expressions',body:'A regular expression is a pattern used to search, match, split or replace text. Python’s re module provides operations such as search(), match(), fullmatch(), findall() and sub(). Pattern symbols have special meanings: a dot matches a character, character classes describe allowed characters, quantifiers describe repetition, and groups capture parts of a match. Use raw strings for patterns so backslashes are easier to read. A regex can check text shape, but it is not a substitute for every kind of semantic validation.',task:'Write a pattern that finds a simple identifier in text, use findall() to collect matches, and explain the difference between search() and fullmatch().',parts:[{part:'pattern',meaning:'The regular-expression instructions describing text to find.'},{part:'character class',meaning:'A bracket expression describing one allowed character from a set.'},{part:'quantifier',meaning:'A symbol controlling how many repetitions are accepted.'},{part:'capture group',meaning:'A parenthesised part of a pattern whose matched text can be retrieved.'}]}],
  19: [{title:'30 Days of Python · Day 19 — File handling',body:'File handling moves information between a running program and stored files. open() creates a file object, and the mode controls whether you read, write or append. Use with so the file is closed even if an error occurs. Text encoding determines how characters are converted to bytes; UTF-8 is a common explicit choice. Distinguish a file path from the file contents, and avoid overwriting important data accidentally.',task:'Write a short UTF-8 text file with with open(), read it back, and then append one new line. Explain the difference between write mode and append mode.',parts:[{part:'path',meaning:'The location and name used to identify a file.'},{part:'mode',meaning:'The requested file operation, such as read, write or append.'},{part:'encoding',meaning:'The rule for converting text characters to and from bytes.'},{part:'context manager',meaning:'The with statement pattern that reliably manages and closes a resource.'}]}],
  21: [{title:'30 Days of Python · Day 21 — Classes and objects',body:'A class defines a kind of object and describes the data and behaviour its instances can have. An object is a particular instance created from that class. Attributes store information on an object; methods are functions defined on the class. __init__ initialises a new instance, and self refers to the current instance passed to an instance method. A class is useful when data and the operations that belong to that data should be organised together.',task:'Create a class for a course enrolment with learner name and progress attributes, plus a method that updates progress. Create two separate objects and prove their state is independent.',parts:[{part:'class',meaning:'A definition describing the structure and behaviour of instances.'},{part:'instance',meaning:'A particular object created from a class.'},{part:'attribute',meaning:'Data associated with an object or class.'},{part:'method',meaning:'A function defined on a class.'}]}],
  38: [{title:'30 Days of Python · Day 24 — Statistics',body:'Statistics helps describe a collection of observations and reason about variation. The mean is the arithmetic average and can be pulled by extreme values. The median is the middle value after sorting and is often more robust to outliers. Range measures the distance between the minimum and maximum; variance and standard deviation describe spread around the mean. A statistic is a summary, not a guarantee that every observation behaves like the summary.',task:'For a small list of response times, calculate the mean, median, minimum, maximum and range. Add one unusually large value and explain which summaries change most.',parts:[{part:'mean',meaning:'The sum of values divided by the number of values.'},{part:'median',meaning:'The middle value after sorting, or the average of the two middle values.'},{part:'outlier',meaning:'An observation unusually far from the rest of the data.'},{part:'spread',meaning:'A description of how widely values vary.'}]}],
  40: [{title:'30 Days of Python · Day 25 — Pandas',body:'Pandas is a Python library for working with labelled tabular data. A Series is a one-dimensional labelled collection; a DataFrame is a table with rows and columns. Read a dataset, inspect its shape and column names, select columns, filter rows, handle missing values, group records and calculate summaries. Learn to distinguish a column label from a row index, and inspect data types before performing calculations. Do not assume that a column containing digits is already numeric.',task:'Load a small DataFrame, inspect its first rows and data types, filter records by a condition, handle a missing value, group by a category, and explain each transformation.',parts:[{part:'Series',meaning:'A one-dimensional labelled array.'},{part:'DataFrame',meaning:'A two-dimensional table with labelled rows and columns.'},{part:'index',meaning:'The labels used to identify rows in a Pandas object.'},{part:'groupby',meaning:'A split–apply–combine operation that calculates results per group.'}]}],
  51: [{title:'30 Days of Python · Day 26 — Python for the web',body:'A Python web application receives requests and sends responses. A web framework provides reusable machinery for routing, request data, responses, templates and other common tasks. A route connects a URL and HTTP method to code that handles the request. A template combines structured data with a presentation. Keep request handling separate from business rules and data access so the application is easier to test and maintain.',task:'Sketch a small web application with a home route and a detail route. Identify the request, route, handler, data lookup and response for each path.',parts:[{part:'request',meaning:'The incoming message describing what a client wants.'},{part:'route',meaning:'The rule that maps a URL and method to a handler.'},{part:'handler',meaning:'The function that processes the request.'},{part:'response',meaning:'The status, headers and content returned to the client.'}]}],
  36: [{title:'30 Days of Python · Day 27 — Python with MongoDB',body:'MongoDB is a document-oriented database. A database contains collections, and a collection contains documents, commonly represented in Python as dictionary-like objects. A document can hold nested values and arrays. Queries select documents by matching fields; updates change selected fields. Learn the difference between a document database and a relational table, and do not assume that flexible document structure means data validation is unnecessary.',task:'Model a learner profile as a document with nested progress. Describe how you would insert it, query by learner identifier, update one progress field, and avoid storing duplicate identities.',parts:[{part:'database',meaning:'A system that stores and manages persistent information.'},{part:'collection',meaning:'A group of related documents.'},{part:'document',meaning:'A record represented as field/value data, often with nested structure.'},{part:'query',meaning:'A description of which documents should be selected.'}]}],
  28: [{title:'30 Days of Python · Day 22 — Web scraping',body:'Web scraping is the process of requesting a web page and extracting information from its response. A scraper typically sends an HTTP request, checks whether the request succeeded, parses the returned HTML, and selects the elements containing the desired information. HTML describes page structure; it is not the same as the visual page. Websites may change their markup, require JavaScript, limit request rates or prohibit automated collection. Respect a site’s terms, robots guidance and access controls, and prefer an official API when one exists.',task:'Using a permitted static sample HTML document, parse its title and a list of links. Explain the difference between requesting HTML, parsing it, and extracting a particular element.',parts:[{part:'HTTP request',meaning:'A message asking a web server for a resource.'},{part:'HTML',meaning:'Markup that describes the structure and content of a web page.'},{part:'parser',meaning:'A tool that turns markup text into a structure that code can inspect.'},{part:'selector',meaning:'A rule used to identify particular elements in the parsed document.'}]},
    {title:'30 Days of Python · Day 28 — Working with APIs',body:'An API is a defined way for one program to communicate with another. A web API commonly uses HTTP methods such as GET and POST, status codes to describe the result, headers for metadata, and a body for data. JSON is a common data format. A client should set timeouts, check status codes, handle network errors, and validate the shape of the returned data before trusting it.',task:'Design a client request for a read-only endpoint. Identify the method, URL, headers, expected status, JSON response shape, timeout and failure cases.',parts:[{part:'endpoint',meaning:'A particular API address that provides an operation or resource.'},{part:'HTTP method',meaning:'The action category, such as GET or POST.'},{part:'status code',meaning:'A numeric result describing the outcome of an HTTP request.'},{part:'JSON',meaning:'A text format for representing structured data.'}]}],
  29: [{title:'30 Days of Python · Day 29 — Building an API',body:'Building an API means defining a stable contract for other programs. A route accepts a request, validates incoming data, calls application logic and returns a response. A schema describes the expected shape and types of data. Good APIs return appropriate status codes and useful error details without exposing secrets or internal stack traces. Authentication answers who the caller is; authorization determines what that caller may do.',task:'Design a create-learner endpoint with a request schema, required fields, validation rules, success response and at least two error responses. Explain the contract from the client’s perspective.',parts:[{part:'route',meaning:'The URL and method combination that selects an API operation.'},{part:'schema',meaning:'A definition of the expected fields, types and constraints.'},{part:'validation',meaning:'Checking request data before application logic uses it.'},{part:'authorization',meaning:'Deciding whether an authenticated caller has permission to perform an action.'}]}],
  60: [{title:'30 Days of Python · Day 30 — Conclusions and independent continuation',body:'Finishing a guided curriculum does not mean memorising every Python feature. It means knowing how to break a problem into smaller steps, choose a suitable data structure, write and test a function, read documentation, inspect errors, and learn an unfamiliar library safely. A complete project should be explainable: what problem it solves, how information flows through it, how failures are handled, how it is tested, and how another person can run it.',task:'Choose a real problem, write a short requirement, plan the data and functions, build a small working version, test normal and failure cases, document setup, and explain what you would improve next.',parts:[{part:'decomposition',meaning:'Breaking a larger problem into smaller tasks that can be implemented and tested.'},{part:'verification',meaning:'Collecting evidence that the program meets its requirements.'},{part:'documentation',meaning:'Instructions and explanations that help another person understand and run the project.'},{part:'next step',meaning:'A specific improvement chosen from evidence, not a random feature addition.'}]}]
};

function addThirtyDayCurriculumCoverage(lessonNumber:number, guide:TeachingGuide):TeachingGuide {
  const additions = thirtyDayCoverage[lessonNumber] ?? [];
  if (!additions.length) return guide;

  // Blend the additional curriculum concepts into the existing teaching sequence.
  // No day labels, course headings, or separate curriculum sections are rendered.
  const deepDive = [...(guide.deepDive ?? [])] as any[];
  if (deepDive.length < 22) return guide;

  // Existing lesson structure: [1] mental model, [2] vocabulary,
  // [9] core operation, [20] second worked example, [21] extension.
  const appendText = (current:string, addition:string) => {
    const base = String(current ?? '').trim();
    const extra = String(addition ?? '').trim();
    if (!extra || base.includes(extra.slice(0, 90))) return base;
    return base ? `${base}\n\n${extra}` : extra;
  };

  for (const addition of additions) {
    const operationPoint = deepDive[9];
    operationPoint.body = appendText(operationPoint.body, addition.body);

    const vocabularyPoint = deepDive[2];
    const existingParts = Array.isArray(vocabularyPoint.breakdown) ? vocabularyPoint.breakdown : [];
    const knownParts = new Set(existingParts.map((part:any) => String(part.part ?? '').toLowerCase()));
    vocabularyPoint.breakdown = [...existingParts, ...addition.parts.filter((part:any) => !knownParts.has(String(part.part ?? '').toLowerCase()))];

    const practicePoint = deepDive[20];
    practicePoint.tryIt = appendText(practicePoint.tryIt, addition.task);
  }

  return {...guide, deepDive};
}


function authorLessonTwoExamples(guide: TeachingGuide): TeachingGuide {
  const examples = [
    {
      title: "01 · Give a value a descriptive name",
      code: `crew_size = 4\nprint(crew_size)`,
      explanation: "The name crew_size gives the number 4 a meaning. A reader can understand what the value represents without guessing.",
      whatPythonDoes: "Python evaluates 4, binds the name crew_size to that integer, then looks up the name when print() runs.",
      tryIt: "Change 4 to another whole number. Keep the name crew_size and predict the output first.",
      outputExplanation: "The console displays the integer currently associated with crew_size."
    },
    {
      title: "02 · Reuse one value more than once",
      code: `crew_size = 4\nprint(crew_size)\nprint(crew_size)\nprint(crew_size + 1)`,
      explanation: "Once a value has a name, the program can use that name in several places. You do not need to type the original value repeatedly.",
      whatPythonDoes: "Python retrieves the value associated with crew_size for each use. The final expression adds one without changing the stored value.",
      tryIt: "Add another print(crew_size) statement and check whether the variable itself changes.",
      outputExplanation: "The first two lines show 4, and the expression on the last line shows 5."
    },
    {
      title: "03 · Reassign a name",
      code: `crew_size = 4\nprint(crew_size)\ncrew_size = 6\nprint(crew_size)`,
      explanation: "Assignment can bind an existing name to a new value. The second assignment changes what crew_size refers to.",
      whatPythonDoes: "Python first binds crew_size to 4. Later, it evaluates 6 and rebinds crew_size to that new integer.",
      tryIt: "Change the second assignment to 10. Predict both printed lines.",
      outputExplanation: "The first print happens before reassignment and displays 4. The second happens after reassignment and displays 6."
    },
    {
      title: "04 · Calculate using named values",
      code: `capacity = 12\noccupied = 7\navailable = capacity - occupied\nprint(available)`,
      explanation: "Descriptive names make a calculation easier to read. The expression explains the relationship between the values.",
      whatPythonDoes: "Python looks up capacity and occupied, subtracts 7 from 12, and binds the result 5 to available.",
      tryIt: "Change occupied to 9. Work out the result before running the code.",
      outputExplanation: "The available variable refers to 5, so the console displays 5."
    },
    {
      title: "05 · Check the type of a value",
      code: `crew_size = 4\nprint(type(crew_size))\nprint(type(crew_size).__name__)`,
      explanation: "A variable refers to an object, and type() lets you inspect the kind of object. The second print displays the type's short name.",
      whatPythonDoes: "Python looks up crew_size, passes its value to type(), then reads the __name__ attribute of the returned type object.",
      tryIt: "Change the assigned value to 4.5 and predict the type name.",
      outputExplanation: "The type name for 4 is int because crew_size refers to an integer."
    },
    {
      title: "06 · Store text in a variable",
      code: `vessel_name = "Aurora"\nprint(vessel_name)\nprint("Vessel: " + vessel_name)`,
      explanation: "A variable can refer to text just as it can refer to a number. A descriptive name tells the reader what the text represents.",
      whatPythonDoes: "Python binds vessel_name to a string, retrieves it for the first print, then concatenates it with the label for the second print.",
      tryIt: "Replace Aurora with another vessel name. Keep the label unchanged.",
      outputExplanation: "The first line displays the name; the second displays the label followed by that name."
    },
    {
      title: "07 · Count characters with len()",
      code: `vessel_name = "Aurora"\nname_length = len(vessel_name)\nprint(name_length)`,
      explanation: "len() returns the number of characters in a string. Saving that result in a named variable makes it available for later use.",
      whatPythonDoes: "Python passes the string referred to by vessel_name to len(), receives 6, and binds name_length to 6.",
      tryIt: "Change Aurora to Harbor Console and predict the character count, including the space.",
      outputExplanation: "Aurora contains six characters, so name_length is 6."
    },
    {
      title: "08 · Convert numeric text to an integer",
      code: `crew_text = "27"\ncrew_count = int(crew_text)\nprint(crew_count + 3)`,
      explanation: "Text that contains digits is still a string. int() converts valid integer text into an integer so arithmetic can be performed.",
      whatPythonDoes: "Python looks up crew_text, converts the string '27' to integer 27, binds crew_count to that integer, then adds 3.",
      tryIt: "Change the text to '40'. Then try 'twenty' and read the error.",
      outputExplanation: "The converted integer 27 plus 3 produces 30."
    },
    {
      title: "09 · Convert a number to decimal form",
      code: `temperature_text = "21.5"\ntemperature = float(temperature_text)\nprint(temperature)\nprint(type(temperature).__name__)`,
      explanation: "float() converts valid numeric text into a floating-point number. The variable name describes what the converted value represents.",
      whatPythonDoes: "Python converts the string '21.5' to a float, binds temperature to the result, then prints the value and its type name.",
      tryIt: "Change the text to '18.25' and predict both lines.",
      outputExplanation: "The first line displays 21.5 and the second displays float."
    },
    {
      title: "10 · Convert a number into text",
      code: `dock_number = 3\ndock_label = "Dock " + str(dock_number)\nprint(dock_label)`,
      explanation: "str() converts a value to its string representation. This allows the number to be joined with other text.",
      whatPythonDoes: "Python retrieves dock_number, converts 3 to the string '3', concatenates it with 'Dock ', and binds the result to dock_label.",
      tryIt: "Change dock_number to 12. Predict the complete label.",
      outputExplanation: "The variable dock_label contains the string Dock 3."
    },
    {
      title: "11 · Update a value using its current value",
      code: `fuel_level = 50\nfuel_level = fuel_level - 8\nprint(fuel_level)`,
      explanation: "The right side of an assignment is evaluated first. This statement reads the old value, subtracts 8, and then assigns the result back to the same name.",
      whatPythonDoes: "Python looks up fuel_level as 50, calculates 42, and rebinds fuel_level to 42.",
      tryIt: "Change the subtraction to 15. Trace the old value and new value.",
      outputExplanation: "The updated fuel_level is 42."
    },
    {
      title: "12 · Use the shorter augmented assignment",
      code: `score = 10\nscore += 5\nprint(score)`,
      explanation: "The += operator adds a value to the current value and assigns the result back to the same variable. It is a shorter form of score = score + 5.",
      whatPythonDoes: "Python reads score as 10, adds 5, and updates score to 15.",
      tryIt: "Replace += 5 with -= 3. Predict the result.",
      outputExplanation: "The score variable contains 15 after the update."
    },
    {
      title: "13 · Create a new value from two variables",
      code: `ticket_price = 120\nnumber_of_tickets = 3\ntotal_cost = ticket_price * number_of_tickets\nprint(total_cost)`,
      explanation: "A new variable can store the result of a calculation involving other variables. The names make the calculation's purpose clear.",
      whatPythonDoes: "Python retrieves 120 and 3, multiplies them, and binds 360 to total_cost.",
      tryIt: "Change the number of tickets to 5 and calculate the new total.",
      outputExplanation: "Three tickets at 120 each produce a total cost of 360."
    },
    {
      title: "14 · Assign the result of a built-in function",
      code: `message = "harbor ready"\nuppercase_message = message.upper()\nprint(uppercase_message)`,
      explanation: "A method such as upper() returns a new string. Assigning the result to another name lets you keep both the original and transformed values.",
      whatPythonDoes: "Python retrieves message, calls upper() on the string, and binds the returned uppercase string to uppercase_message.",
      tryIt: "Print message as well as uppercase_message to compare the two values.",
      outputExplanation: "The transformed variable contains HARBOR READY while message still contains harbor ready."
    },
    {
      title: "15 · Give a Boolean value a meaningful name",
      code: `is_dock_open = True\nprint(is_dock_open)\nprint(type(is_dock_open).__name__)`,
      explanation: "A variable can refer to a Boolean value. Names beginning with is_ often make true-or-false information easier to recognise.",
      whatPythonDoes: "Python binds is_dock_open to True, prints that value, and inspects its type.",
      tryIt: "Change True to False and predict both output lines.",
      outputExplanation: "The first line displays True and the type name is bool."
    },
    {
      title: "16 · Store the absence of a value",
      code: `arrival_time = None\nprint(arrival_time)\nprint(arrival_time is None)`,
      explanation: "None is a special value used to represent the absence of a value. It is different from zero, False, and the text 'None'.",
      whatPythonDoes: "Python binds arrival_time to None, displays it, then evaluates whether the name refers to None.",
      tryIt: "Assign arrival_time the string '09:30' and run the comparison again.",
      outputExplanation: "The first line displays None and the second displays True."
    },
    {
      title: "17 · Assign several related values",
      code: `vessel_name = "Aurora"\ncrew_size = 6\nis_ready = True\nprint(vessel_name)\nprint(crew_size)\nprint(is_ready)`,
      explanation: "A program can use several descriptive names to keep different pieces of information organised. Each name can refer to a different type of value.",
      whatPythonDoes: "Python processes the assignments in order, creating three name-to-value bindings, then retrieves and prints each value.",
      tryIt: "Add a fourth variable named destination and print it.",
      outputExplanation: "The three lines display the vessel name, crew count, and readiness value in that order."
    },
    {
      title: "18 · Swap two values with a temporary name",
      code: `first_dock = "North"\nsecond_dock = "South"\ntemporary = first_dock\nfirst_dock = second_dock\nsecond_dock = temporary\nprint(first_dock)\nprint(second_dock)`,
      explanation: "A temporary variable can hold one value while two names are updated. This makes the swap easy to trace.",
      whatPythonDoes: "Python saves North in temporary, assigns South to first_dock, then assigns the saved North to second_dock.",
      tryIt: "Trace the three names after every assignment before running the code.",
      outputExplanation: "The values are swapped: first_dock is South and second_dock is North."
    },
    {
      title: "19 · Assign the same starting value to two names",
      code: `default_capacity = 20\nnorth_capacity = default_capacity\nsouth_capacity = default_capacity\nprint(north_capacity + south_capacity)`,
      explanation: "Two different names can refer to the same immutable integer value. Each name can then be used in a separate calculation.",
      whatPythonDoes: "Python binds default_capacity to 20, then binds both north_capacity and south_capacity to the value 20.",
      tryIt: "Change north_capacity to 15 after the assignments. Check whether south_capacity changes.",
      outputExplanation: "The two values are 20 and 20, so their sum is 40."
    },
    {
      title: "20 · Combine variables and built-in functions",
      code: `crew_text = "8"\ncrew_count = int(crew_text)\ncrew_name = "Mira"\nsummary = crew_name + " leads " + str(crew_count) + " crew members"\nprint(summary)\nprint(len(summary))`,
      explanation: "This example combines descriptive names, conversion, string building, and len(). Each intermediate value has a name so the program is easier to read and inspect.",
      whatPythonDoes: "Python converts the text 8 to an integer, converts that integer back to text for concatenation, builds summary, then counts the characters in summary.",
      tryIt: "Change the crew name and crew count. Predict the sentence and its length.",
      outputExplanation: "The first line displays the complete sentence. The second line displays the number of characters in that sentence."
    }
  ];
  return { ...guide, examples };
}


/**
 * Lesson 2 is intentionally authored separately from the generic lesson
 * scaffolding. It gives beginners a complete, topic-specific route through
 * variables, assignment, names, types, reassignment and practical use.
 */
const completeLessonTwoDepth = (guide: TeachingGuide): TeachingGuide => {
  const deepDive = [
    {
      title: '01 · The problem: values need useful names',
      body: 'Imagine a program that needs to remember a vessel name, a crew count and whether the vessel is ready. You could write the values directly wherever they are needed, but that becomes repetitive and difficult to update. A variable gives a value a meaningful name. Instead of asking the reader to remember what 4 means, you can call it crew_size.',
      code: 'crew_size = 4\nprint(crew_size)',
      breakdown: [
        { part: 'crew_size', meaning: 'The variable name. It gives the information a readable label.' },
        { part: '=', meaning: 'The assignment operator. It binds the name on the left to the result on the right.' },
        { part: '4', meaning: 'The integer value being assigned to the name.' },
        { part: 'print(crew_size)', meaning: 'Looks up the current value associated with crew_size and displays it.' },
      ],
      whatPythonDoes: 'Python evaluates the integer 4, associates the name crew_size with that value, then looks up the name when print() executes. The console displays 4.',
      tryIt: 'Change 4 to 9. Keep the variable name unchanged, predict the output, and then run the code.',
    },
    {
      title: '02 · A variable name is not the value itself',
      body: 'A variable is best understood as a name that refers to a value. The name crew_size is not the number 4; it is how your program refers to that number. This distinction matters because one name can later refer to a different value. Python does not permanently glue the name to its first assignment.',
      code: 'crew_size = 4\nprint(crew_size)\nprint(crew_size + 2)',
      breakdown: [
        { part: 'crew_size', meaning: 'A name Python can look up while the program runs.' },
        { part: '4', meaning: 'The integer value currently associated with the name.' },
        { part: 'crew_size + 2', meaning: 'Reads the current value, adds 2, and produces 6 without changing crew_size.' },
      ],
      whatPythonDoes: 'Python first binds crew_size to 4. Each later use of crew_size retrieves that current value. The addition creates a result of 6, but it does not automatically update the variable.',
      tryIt: 'Add print(crew_size) after the calculation. Confirm that the variable still contains 4.',
    },
    {
      title: '03 · Understand the assignment operator =',
      body: 'The single equals sign = means assignment in Python. It tells Python to evaluate the expression on the right and bind the resulting value to the name on the left. It does not ask whether two things are mathematically equal. That is a different operation, introduced later as ==.',
      code: 'vessel_name = "Aurora"\ncrew_size = 4\nprint(vessel_name)\nprint(crew_size)',
      breakdown: [
        { part: 'vessel_name', meaning: 'The name that will refer to the vessel name value.' },
        { part: '=', meaning: 'Assignment: evaluate the right side and bind its result to the left-side name.' },
        { part: '"Aurora"', meaning: 'A string value because it is enclosed in quotation marks.' },
        { part: 'crew_size = 4', meaning: 'A second, independent assignment to another name.' },
      ],
      whatPythonDoes: 'Python processes each assignment. It evaluates "Aurora" and binds vessel_name to that string, then evaluates 4 and binds crew_size to that integer. The print calls retrieve and display those values.',
      tryIt: 'Change only the value on the right side of crew_size = 4. Predict which output line will change.',
    },
    {
      title: '04 · Python evaluates the right side first',
      body: 'An assignment can contain a calculation. Python must work out the right-hand expression before it can assign the result. This is why a line such as available = capacity - occupied works: Python retrieves both existing values, subtracts them, and then assigns the answer to available.',
      code: 'capacity = 12\noccupied = 7\navailable = capacity - occupied\nprint(available)',
      breakdown: [
        { part: 'capacity = 12', meaning: 'Creates the name capacity with the value 12.' },
        { part: 'occupied = 7', meaning: 'Creates the name occupied with the value 7.' },
        { part: 'capacity - occupied', meaning: 'Looks up 12 and 7, then calculates 5.' },
        { part: 'available = ...', meaning: 'Binds available to the calculated result, 5.' },
      ],
      whatPythonDoes: 'Python executes the first two assignments. On the third line it retrieves capacity and occupied, calculates 12 - 7, then binds available to 5. The final line displays 5.',
      tryIt: 'Change occupied to 9. Work out 12 - 9 before running the program.',
    },
    {
      title: '05 · Read a variable by using its name',
      body: 'After assignment, use the variable name wherever the value is needed. Do not put quotation marks around a variable name when you want Python to look it up. Quotation marks would create a string containing the name instead of retrieving the value associated with that name.',
      code: 'vessel_name = "Aurora"\nprint(vessel_name)\nprint("vessel_name")',
      breakdown: [
        { part: 'print(vessel_name)', meaning: 'The name is unquoted, so Python looks up its current value.' },
        { part: 'print("vessel_name")', meaning: 'The quotation marks make this a literal string. Python prints the characters vessel_name.' },
      ],
      whatPythonDoes: 'The first print call displays Aurora. The second displays the literal text vessel_name. The difference is caused by the quotation marks.',
      tryIt: 'Change the variable value to "North Star". Keep both print statements and predict their different outputs.',
    },
    {
      title: '06 · Reassign a variable',
      body: 'A variable can be assigned more than once. This is called reassignment or rebinding. The first print below happens before the second assignment, so it displays the old value. The second print happens after reassignment, so it displays the new value.',
      code: 'crew_size = 4\nprint(crew_size)\ncrew_size = 6\nprint(crew_size)',
      breakdown: [
        { part: 'crew_size = 4', meaning: 'The name first refers to the integer 4.' },
        { part: 'first print()', meaning: 'Displays the value currently associated with the name: 4.' },
        { part: 'crew_size = 6', meaning: 'Rebinds the name to the new integer value 6.' },
        { part: 'second print()', meaning: 'Looks up the name again and displays 6.' },
      ],
      whatPythonDoes: 'Python binds crew_size to 4, displays 4, then evaluates 6 and rebinds crew_size to it. The last print retrieves the updated value and displays 6.',
      tryIt: 'Change the second assignment to 10. Predict both lines, not just the final one.',
    },
    {
      title: '07 · Use a variable more than once',
      body: 'One of the main benefits of a variable is reuse. If the same information is needed in several places, give it a name once and use that name repeatedly. This reduces repeated values and makes later changes safer.',
      code: 'ticket_price = 120\nprint(ticket_price)\nprint(ticket_price * 2)\nprint(ticket_price * 3)',
      breakdown: [
        { part: 'ticket_price = 120', meaning: 'Stores the price once under a meaningful name.' },
        { part: 'ticket_price * 2', meaning: 'Uses the stored price to calculate the cost of two tickets.' },
        { part: 'ticket_price * 3', meaning: 'Uses the same stored price to calculate the cost of three tickets.' },
      ],
      whatPythonDoes: 'Python retrieves 120 for each expression. The expressions produce 240 and 360. Neither multiplication changes the original ticket_price variable.',
      tryIt: 'Change ticket_price to 150. Predict all three outputs and notice that both calculations update automatically.',
    },
    {
      title: '08 · Give variables clear, descriptive names',
      body: 'A good variable name explains what its value represents. Compare x = 28 with learner_age = 28. Both are valid, but learner_age gives another programmer useful information immediately. Prefer names that communicate meaning rather than names that force readers to guess.',
      code: 'learner_name = "Mira"\nlearner_age = 21\nprint(learner_name)\nprint(learner_age)',
      breakdown: [
        { part: 'learner_name', meaning: 'Describes that the string represents a learner’s name.' },
        { part: 'learner_age', meaning: 'Describes that the integer represents an age.' },
        { part: 'print()', meaning: 'Displays the values without changing either variable.' },
      ],
      whatPythonDoes: 'Python creates two name-to-value bindings and then retrieves them for display. The descriptive names do not change the values; they make the code easier for people to understand.',
      tryIt: 'Rename the variables to describe a vessel and its destination. Keep the values and print statements correct.',
    },
    {
      title: '09 · Learn the basic variable naming rules',
      body: 'A Python variable name may contain letters, digits and underscores. It cannot begin with a digit, it cannot contain spaces or hyphens, and it cannot be a reserved Python keyword such as if, for, or class. Names are case-sensitive, so crew_size and Crew_Size are different names.',
      code: 'crew_size = 4\ncrew2_size = 5\ncrew_name = "Mira"\nprint(crew_size, crew2_size, crew_name)',
      breakdown: [
        { part: 'crew_size', meaning: 'Valid: letters and an underscore.' },
        { part: 'crew2_size', meaning: 'Valid: digits may appear after the first character.' },
        { part: 'first character', meaning: 'A variable name must not begin with a digit.' },
        { part: 'case-sensitive', meaning: 'Uppercase and lowercase letters are treated as different characters.' },
      ],
      whatPythonDoes: 'Python recognises each valid identifier as a separate name. It retrieves the three assigned values and print displays them separated by spaces.',
      tryIt: 'Decide whether dock_2, 2_dock, dock-name and dock name are valid identifiers. Explain each decision.',
    },
    {
      title: '10 · Use snake_case for ordinary variable names',
      body: 'Python style commonly uses snake_case for variable names: lowercase words separated by underscores. For example, current_temperature is easier to read than currenttemperature. The underscores are part of the name; they do not perform a calculation.',
      code: 'current_temperature = 24.5\nmaximum_capacity = 18\nprint(current_temperature)\nprint(maximum_capacity)',
      breakdown: [
        { part: 'current_temperature', meaning: 'Two lowercase words joined with an underscore.' },
        { part: 'maximum_capacity', meaning: 'A descriptive multiword name using the same style.' },
        { part: '_', meaning: 'An ordinary character in the identifier, not an operator in this position.' },
      ],
      whatPythonDoes: 'Python treats each complete identifier as a name. It does not split the names into separate words during execution.',
      tryIt: 'Create three snake_case names for a learner’s name, course level and completion status.',
    },
    {
      title: '11 · Variables can refer to different data types',
      body: 'A variable name does not restrict the value to one universal kind. It can refer to an integer, a decimal number, text, a Boolean value, or None. The type of the value determines which operations make sense.',
      code: 'crew_size = 4\nfuel_level = 82.5\nvessel_name = "Aurora"\nis_ready = True\narrival_time = None\nprint(crew_size, fuel_level, vessel_name, is_ready, arrival_time)',
      breakdown: [
        { part: '4', meaning: 'An integer (int), commonly used for whole numbers.' },
        { part: '82.5', meaning: 'A floating-point number (float), used for numbers with a fractional part.' },
        { part: '"Aurora"', meaning: 'A string (str), used for text.' },
        { part: 'True', meaning: 'A Boolean (bool), representing a true-or-false state.' },
        { part: 'None', meaning: 'The special None value, often used to represent no value yet.' },
      ],
      whatPythonDoes: 'Python binds each name to the value on its right. The print call retrieves and displays all five values. The values have different types even though they are displayed in one call.',
      tryIt: 'Change one value at a time and identify its type. Do not add quotation marks around True or None.',
    },
    {
      title: '12 · Inspect a value with type()',
      body: 'The built-in type() function tells you the type of a value. This is useful when a value looks different from what you expected, especially when working with text from input or data received from another place.',
      code: 'crew_size = 4\nfuel_level = 82.5\nvessel_name = "Aurora"\nprint(type(crew_size))\nprint(type(fuel_level))\nprint(type(vessel_name))',
      breakdown: [
        { part: 'type(crew_size)', meaning: 'Asks Python for the type of the value currently referred to by crew_size.' },
        { part: 'int', meaning: 'The type of the integer 4.' },
        { part: 'float', meaning: 'The type of the decimal value 82.5.' },
        { part: 'str', meaning: 'The type of the text value "Aurora".' },
      ],
      whatPythonDoes: 'Python looks up each variable, passes its value to type(), and print displays the resulting type objects as <class ...>.',
      tryIt: 'Add a Boolean variable and a None variable. Use type() to inspect both.',
    },
    {
      title: '13 · Understand the difference between = and ==',
      body: 'The single equals sign = assigns a value to a name. The double equals sign == compares two values and produces True or False. Do not swap them. Assignment changes the program state; comparison asks a question about values.',
      code: 'crew_size = 4\nprint(crew_size == 4)\nprint(crew_size == 6)',
      breakdown: [
        { part: 'crew_size = 4', meaning: 'Assignment: make crew_size refer to 4.' },
        { part: 'crew_size == 4', meaning: 'Comparison: ask whether the current value equals 4.' },
        { part: 'crew_size == 6', meaning: 'Comparison: ask whether the current value equals 6.' },
      ],
      whatPythonDoes: 'Python assigns 4 to crew_size. The first comparison evaluates to True and the second to False. The comparisons do not change crew_size.',
      tryIt: 'Change the assigned value to 6. Predict how both comparison results change.',
    },
    {
      title: '14 · Update a variable using its current value',
      body: 'An assignment can read the same variable on its right side and update it on its left side. Python first retrieves the old value, performs the calculation, and then reassigns the result. This is a common pattern for counters, totals, scores and balances.',
      code: 'fuel_level = 50\nfuel_level = fuel_level - 8\nprint(fuel_level)',
      breakdown: [
        { part: 'fuel_level = 50', meaning: 'The starting value is 50.' },
        { part: 'fuel_level - 8', meaning: 'Reads the old value 50 and calculates 42.' },
        { part: 'fuel_level = ...', meaning: 'Reassigns the name to the calculated value 42.' },
      ],
      whatPythonDoes: 'Python evaluates the right side using the old value before performing the assignment. After the statement finishes, fuel_level refers to 42.',
      tryIt: 'Change the subtraction to 15. Write down the old value, the calculation and the new value.',
    },
    {
      title: '15 · Use augmented assignment',
      body: 'Python provides shorter assignment operators for common updates. For example, score += 5 means score = score + 5. The operator updates the variable using its current value. Similar forms include -=, *= and /=.',
      code: 'score = 10\nscore += 5\nscore -= 3\nprint(score)',
      breakdown: [
        { part: 'score = 10', meaning: 'Sets the starting score to 10.' },
        { part: 'score += 5', meaning: 'Adds 5 to the current score, making it 15.' },
        { part: 'score -= 3', meaning: 'Subtracts 3 from the current score, making it 12.' },
      ],
      whatPythonDoes: 'Python updates score in sequence: 10 becomes 15, then 15 becomes 12. The final print displays 12.',
      tryIt: 'Try score *= 2 after the other updates. Trace the value after each statement.',
    },
    {
      title: '16 · Convert text to a number when needed',
      body: 'Text that contains digits is still text. The string "27" is not the same type as the integer 27. Use int() to convert valid whole-number text to an integer, or float() to convert valid decimal text to a floating-point number. Conversion can fail if the text does not represent a valid number.',
      code: 'crew_text = "27"\ncrew_count = int(crew_text)\nprint(crew_count + 3)\nprint(type(crew_count).__name__)',
      breakdown: [
        { part: 'crew_text', meaning: 'Refers to a string containing the two characters 2 and 7.' },
        { part: 'int(crew_text)', meaning: 'Converts valid integer text into the integer 27.' },
        { part: 'crew_count + 3', meaning: 'Adds two integers and produces 30.' },
        { part: '__name__', meaning: 'Reads the short name of the type object, which is int here.' },
      ],
      whatPythonDoes: 'Python converts "27" into 27, assigns that integer to crew_count, adds 3, and displays 30. It then displays the type name int.',
      tryIt: 'Try "40" and then "forty". Predict the successful result first; run the invalid conversion separately and read the ValueError.',
    },
    {
      title: '17 · Convert a value to text with str()',
      body: 'When you need to combine a number with text, convert the number to a string with str(). This does not turn the original numeric variable into text; it creates a string representation that can be used in a message.',
      code: 'dock_number = 3\ndock_label = "Dock " + str(dock_number)\nprint(dock_label)\nprint(type(dock_number).__name__)',
      breakdown: [
        { part: 'dock_number = 3', meaning: 'Stores the integer 3.' },
        { part: 'str(dock_number)', meaning: 'Creates the string "3" from the integer value.' },
        { part: '"Dock " + ...', meaning: 'Joins two strings to create one label.' },
        { part: 'type(dock_number)', meaning: 'Checks that dock_number is still an integer.' },
      ],
      whatPythonDoes: 'Python converts the integer to text for the concatenation, binds the completed label to dock_label, and leaves dock_number referring to the integer 3.',
      tryIt: 'Change dock_number to 12. Predict the label and the type name.',
    },
    {
      title: '18 · Store true-or-false information',
      body: 'A Boolean variable stores one of two values: True or False. Boolean names often begin with is_, has_ or can_ because the name reads like a yes-or-no question. Remember the capital first letter and do not put quotation marks around Boolean values.',
      code: 'is_dock_open = True\nhas_crew = False\nprint(is_dock_open)\nprint(has_crew)',
      breakdown: [
        { part: 'True', meaning: 'A Boolean value representing a true state.' },
        { part: 'False', meaning: 'A Boolean value representing a false state.' },
        { part: 'is_dock_open', meaning: 'A descriptive name for a yes-or-no condition.' },
        { part: 'has_crew', meaning: 'A second Boolean name describing whether crew are present.' },
      ],
      whatPythonDoes: 'Python binds each name to its Boolean value and displays True followed by False. These are Boolean values, not strings.',
      tryIt: 'Reverse both values. Predict the output and explain what the names now communicate.',
    },
    {
      title: '19 · Use None when a value is not available yet',
      body: 'None is a special Python value that represents the absence of a value. For example, a vessel may not have an arrival time yet. None is not the same as 0, False, an empty string, or the text "None". Use is None when checking for this exact value.',
      code: 'arrival_time = None\nprint(arrival_time)\nprint(arrival_time is None)\narrival_time = "09:30"\nprint(arrival_time is None)',
      breakdown: [
        { part: 'arrival_time = None', meaning: 'Records that an arrival time has not been provided.' },
        { part: 'is None', meaning: 'Checks whether the name refers to the special None value.' },
        { part: 'arrival_time = "09:30"', meaning: 'Reassigns the name to a string containing a time.' },
        { part: 'last comparison', meaning: 'Now produces False because arrival_time no longer refers to None.' },
      ],
      whatPythonDoes: 'Python first displays None and True. After reassignment, arrival_time refers to the string "09:30", so the final check displays False.',
      tryIt: 'Compare None with 0, False and "". Explain why they are not interchangeable.',
    },
    {
      title: '20 · Put variables together in a small program',
      body: 'A useful program usually has several names, not just one. Give each piece of information a clear name, calculate derived values from the original values, and print a readable result. This is the beginning of organising a program around meaningful data.',
      code: 'vessel_name = "Aurora"\ncrew_size = 6\ncapacity = 10\navailable_places = capacity - crew_size\nis_ready = available_places >= 0\nprint(vessel_name)\nprint(available_places)\nprint(is_ready)',
      breakdown: [
        { part: 'vessel_name', meaning: 'Stores the vessel name as text.' },
        { part: 'crew_size and capacity', meaning: 'Store two integer values used in the calculation.' },
        { part: 'available_places', meaning: 'Stores a calculated value derived from capacity and crew_size.' },
        { part: 'is_ready', meaning: 'Stores the Boolean result of a comparison.' },
      ],
      whatPythonDoes: 'Python creates the original values, calculates 10 - 6 to get 4, checks whether 4 is greater than or equal to zero, and stores True in is_ready. It then prints the vessel name, available places and readiness state.',
      tryIt: 'Change crew_size to 12. Predict available_places and is_ready. Explain why the result changes.',
    },
  ];

  const exercises = [
    { title: '01 · Create your first variable', prompt: 'Create a variable named crew_size and assign it the integer 4. Print the variable. Do not print the number directly.', hint: 'Write the assignment first, then pass the variable name to print(). Do not put quotation marks around the variable name.', expected: 'The program assigns 4 to crew_size and displays 4.', starterCode: '# Create crew_size and print its value\n', points: 5 },
    { title: '02 · Give text a name', prompt: 'Create a variable named vessel_name containing the text Aurora. Print the variable.', hint: 'Text must be enclosed in matching quotation marks. The variable name itself should not be quoted in print().', expected: 'Aurora', starterCode: '# Store the vessel name, then print it\n', points: 5 },
    { title: '03 · Store two different types', prompt: 'Create learner_name with the text Mira and learner_age with the integer 21. Print both values on separate lines.', hint: 'Use one assignment per variable and one print() call per output line.', expected: 'Mira on the first line and 21 on the second.', starterCode: '# Create learner_name and learner_age\n', points: 5 },
    { title: '04 · Read a value more than once', prompt: 'Assign 12 to ticket_price. Print ticket_price, then print ticket_price multiplied by 2. Do not repeat 12 in the calculation.', hint: 'Use the variable name in both print statements.', expected: '12 on the first line and 24 on the second.', starterCode: 'ticket_price = 12\n# Print the value and its double\n', points: 5 },
    { title: '05 · Reassign a variable', prompt: 'Assign 4 to crew_size and print it. Then assign 6 to the same variable and print it again.', hint: 'Use the same variable name for both assignments. Keep the first print before the second assignment.', expected: '4 on the first line and 6 on the second.', starterCode: '# Assign, print, reassign, and print again\n', points: 5 },
    { title: '06 · Calculate with named values', prompt: 'Create capacity = 15 and occupied = 9. Calculate the remaining places in a variable named available, then print available.', hint: 'The calculation is capacity minus occupied. Store the result using a third variable.', expected: '6', starterCode: 'capacity = 15\noccupied = 9\n# Calculate and print available\n', points: 5 },
    { title: '07 · Choose a descriptive name', prompt: 'A program stores the number of books a learner has borrowed. Create a descriptive variable name and assign it 3. Print the value. Briefly explain why your name is clearer than x.', hint: 'Use a name such as borrowed_books. Python permits underscores in names.', expected: 'A descriptive variable such as borrowed_books with value 3, printed correctly, plus a clear explanation.', starterCode: '# Choose a meaningful variable name\n', points: 5 },
    { title: '08 · Repair invalid variable names', prompt: 'The following names are intended to represent a dock number and crew count: 2dock = 4 and crew-count = 6. Rewrite both assignments using valid Python variable names.', hint: 'A name cannot begin with a digit or contain a hyphen. Use an underscore instead.', expected: 'For example: dock_2 = 4 and crew_count = 6.', starterCode: '# Rewrite both assignments with valid names\n', points: 5 },
    { title: '09 · Inspect a data type', prompt: 'Create fuel_level = 82.5. Use type() to display its type. Then use type(fuel_level).__name__ to display the short type name.', hint: 'The value 82.5 is a floating-point number. The short type name is float.', expected: 'The first output is <class \'float\'> and the second is float.', starterCode: 'fuel_level = 82.5\n# Inspect its type in both ways\n', points: 5 },
    { title: '10 · Distinguish assignment from comparison', prompt: 'Assign 5 to score. Print the result of score == 5 and then score == 8. Do not use = for the comparisons.', hint: 'One equals sign assigns. Two equals signs compare and produce True or False.', expected: 'True on the first line and False on the second.', starterCode: 'score = 5\n# Print both comparisons\n', points: 5 },
    { title: '11 · Update a value using itself', prompt: 'Start with fuel_level = 60. Subtract 12 from the current value and assign the result back to fuel_level. Print the updated value.', hint: 'Use fuel_level = fuel_level - 12. The right side is evaluated before the assignment.', expected: '48', starterCode: 'fuel_level = 60\n# Update and print fuel_level\n', points: 10 },
    { title: '12 · Use augmented assignment', prompt: 'Start with score = 10. Add 5 using +=, then subtract 2 using -=. Print the final score.', hint: 'Apply the updates in order: first score += 5, then score -= 2.', expected: '13', starterCode: 'score = 10\n# Update score with augmented assignment\n', points: 10 },
    { title: '13 · Convert numeric text', prompt: 'The variable crew_text contains the string "27". Convert it to an integer named crew_count, add 3, and print the result.', hint: 'Use int(crew_text) before performing arithmetic.', expected: '30', starterCode: 'crew_text = "27"\n# Convert, calculate, and print\n', points: 10 },
    { title: '14 · Build a label with str()', prompt: 'Assign the integer 7 to dock_number. Create dock_label containing the text Dock followed by the number. Use str() to convert the number before joining it to the text.', hint: 'Use "Dock " + str(dock_number). Keep the space after Dock inside the string.', expected: 'Dock 7', starterCode: 'dock_number = 7\n# Build and print dock_label\n', points: 10 },
    { title: '15 · Store a Boolean state', prompt: 'Create is_dock_open with the Boolean value True. Print it and print its type name. Do not put quotation marks around True.', hint: 'Use type(is_dock_open).__name__ to display bool.', expected: 'True followed by bool on the next line.', starterCode: '# Create and inspect is_dock_open\n', points: 10 },
    { title: '16 · Represent a value that is not known yet', prompt: 'Create arrival_time and assign None. Print the value, then print whether arrival_time is None.', hint: 'None is written with a capital N and no quotation marks. Use is None for the check.', expected: 'None followed by True.', starterCode: '# Create and check arrival_time\n', points: 10 },
    { title: '17 · Track a simple order total', prompt: 'Create item_price = 45 and item_quantity = 3. Calculate total_cost using the two variables and print the result. Then change item_quantity to 4 and print the new total.', hint: 'Use multiplication and reassign item_quantity before calculating the second total.', expected: '135 for three items and 180 for four items.', starterCode: 'item_price = 45\nitem_quantity = 3\n# Calculate and print both totals\n', points: 10 },
    { title: '18 · Swap two values with a temporary variable', prompt: 'Assign North to first_dock and South to second_dock. Use a temporary variable to swap their values. Print first_dock and second_dock after the swap.', hint: 'Save first_dock in temporary before replacing it. Then move second_dock into first_dock and temporary into second_dock.', expected: 'South on the first line and North on the second.', starterCode: 'first_dock = "North"\nsecond_dock = "South"\n# Swap the values using temporary\n', points: 10 },
    { title: '19 · Build a small status report', prompt: 'Create vessel_name, crew_size, capacity and is_ready. Calculate available_places from capacity minus crew_size. Print the vessel name, available places and readiness value. Use meaningful variable names throughout.', hint: 'Use text for the name, integers for counts, and a comparison such as available_places >= 0 for the Boolean state.', expected: 'A working status report that displays the correct vessel name, calculated available places and Boolean readiness value.', starterCode: '# Build the vessel status report\n', points: 10 },
    { title: '20 · Final variable management challenge', prompt: 'Build a small Harbor booking summary. Store a vessel name, ticket price, ticket count and booking status in separate descriptive variables. Calculate the total cost, update the ticket count once, and print a clear summary showing the updated count and total. Explain the role of each variable.', hint: 'Separate the original information from the calculated total. Update the count before calculating the final total.', expected: 'A working program with descriptive variables, a correct updated calculation, readable output and an explanation of how assignment and reassignment work.', starterCode: '# Harbor booking summary\n# Create your variables and build the calculation below\n', points: 15 },
  ];

  const quizzes = [
    { question: 'What is a variable in Python?', options: ['A name that refers to a value', 'A command that always prints text', 'A symbol used only for multiplication', 'A type of comment'], correct: 0, explanation: 'A variable is a name that lets your program refer to a value. The value can then be reused or reassigned through that name.' },
    { question: 'What does the = operator do in crew_size = 4?', options: ['Compares crew_size with 4', 'Assigns the value 4 to the name crew_size', 'Prints the number 4', 'Checks whether crew_size exists'], correct: 1, explanation: 'A single equals sign performs assignment. Python evaluates the right-hand side and binds the result to the name on the left.' },
    { question: 'What is displayed by this code?\ncrew_size = 4\nprint(crew_size)', options: ['crew_size', '4', '"4"', 'Nothing'], correct: 1, explanation: 'The unquoted name crew_size is looked up. Its current value is 4, so print displays 4.' },
    { question: 'What is displayed by print("crew_size") when crew_size = 4?', options: ['4', 'crew_size', 'An undefined-name error', 'True'], correct: 1, explanation: 'Quotation marks create a string literal. Python prints the characters crew_size rather than looking up the variable.' },
    { question: 'Which is a valid Python variable name?', options: ['2dock', 'dock-name', 'dock_name', 'dock name'], correct: 2, explanation: 'A valid identifier can contain letters, digits and underscores, but it cannot begin with a digit or contain spaces or hyphens.' },
    { question: 'Which statement about variable names is correct?', options: ['Python ignores uppercase and lowercase differences', 'crew_size and Crew_Size are different names', 'Variable names must contain a number', 'Variable names cannot contain underscores'], correct: 1, explanation: 'Python is case-sensitive. Uppercase and lowercase letters are treated as different characters.' },
    { question: 'What does this program display?\nsize = 4\nsize = 6\nprint(size)', options: ['4', '6', '4 and 6', 'An error'], correct: 1, explanation: 'The second assignment rebinds size to 6. The print call happens afterward, so it displays the current value 6.' },
    { question: 'What is the result of capacity = 12, occupied = 7, available = capacity - occupied, print(available)?', options: ['19', '5', '12', '7'], correct: 1, explanation: 'Python retrieves 12 and 7, subtracts 7 from 12, and assigns 5 to available.' },
    { question: 'Which built-in function can inspect the type of a value?', options: ['kind()', 'type()', 'value()', 'check()'], correct: 1, explanation: 'type(value) returns the type object for the value. For example, type(4) is int.' },
    { question: 'What is the type name of 82.5?', options: ['int', 'str', 'float', 'bool'], correct: 2, explanation: '82.5 is a floating-point number, whose type name is float.' },
    { question: 'What is the difference between = and ==?', options: ['They both assign values', '= assigns; == compares', '= compares; == assigns', 'There is no difference'], correct: 1, explanation: 'A single equals sign assigns a value. A double equals sign compares two values and produces True or False.' },
    { question: 'What does score += 5 mean?', options: ['Set score to 5 no matter what', 'Add 5 to the current score and assign the result back', 'Compare score with 5', 'Print score five times'], correct: 1, explanation: 'Augmented assignment updates the variable. score += 5 is the shorter form of score = score + 5.' },
    { question: 'What does int("27") produce?', options: ['The string "27"', 'The integer 27', 'The float 27.0', 'The Boolean True'], correct: 1, explanation: 'int() converts valid integer text into an integer value. The result can then be used in arithmetic.' },
    { question: 'What happens when int("twenty") is evaluated?', options: ['It produces 20', 'It produces None', 'It raises a ValueError', 'It silently produces 0'], correct: 2, explanation: 'The text "twenty" does not represent an integer in the required format, so int() raises ValueError.' },
    { question: 'Why might you use str(dock_number)?', options: ['To convert a value into text', 'To convert text into an integer', 'To inspect a variable name', 'To compare two numbers'], correct: 0, explanation: 'str() creates a string representation of a value, which is useful when building a text message containing a number.' },
    { question: 'Which of these is a Boolean value?', options: ['"True"', 'true', 'True', '"False"'], correct: 2, explanation: 'Python Boolean literals are True and False, with an uppercase first letter and no quotation marks.' },
    { question: 'What does None represent?', options: ['The number zero', 'The Boolean value False', 'The text "None"', 'The absence of a value'], correct: 3, explanation: 'None is a special singleton value representing no value. It is different from zero, False, an empty string and the string "None".' },
    { question: 'What is the result of 50 - 8 when the result is assigned back to fuel_level, starting from fuel_level = 50?', options: ['50', '8', '42', '58'], correct: 2, explanation: 'Python reads the current value 50, subtracts 8, and reassigns the resulting value 42 to fuel_level.' },
    { question: 'Which name is the clearest choice for storing the number of available seats?', options: ['x', 'thing', 'available_seats', 'aaa'], correct: 2, explanation: 'available_seats communicates the meaning of the value. Descriptive names reduce guesswork for anyone reading the code.' },
    { question: 'What is the best reason to use variables instead of repeating literal values everywhere?', options: ['They make code easier to read, reuse and update', 'They make every program run instantly', 'They remove the need to understand data types', 'They automatically correct spelling mistakes'], correct: 0, explanation: 'Variables give values meaningful names. Reusing a name makes programs easier to understand and lets you update information in one place.' },
  ];

  const playgrounds = [
    { title: '01 · Give a number a name', goal: 'See how an assignment gives a value a reusable name.', code: 'crew_size = 4\nprint(crew_size)', predict: 'What will print(crew_size) display? Is crew_size printed as text or looked up as a name?', change: 'Change 4 to 9. Keep the variable name unchanged and run it again.', notice: 'The name crew_size refers to the assigned integer. The print call looks up the current value.' },
    { title: '02 · Name or text?', goal: 'Compare an unquoted variable name with a quoted string.', code: 'vessel_name = "Aurora"\nprint(vessel_name)\nprint("vessel_name")', predict: 'Will the two print calls display the same thing?', change: 'Change the assigned vessel name but leave the quoted text unchanged.', notice: 'Quotation marks create text. Without quotes, Python looks up the variable name.' },
    { title: '03 · Watch reassignment happen', goal: 'Observe how a variable can refer to a new value later in the program.', code: 'crew_size = 4\nprint(crew_size)\ncrew_size = 6\nprint(crew_size)', predict: 'Why are there two different output values?', change: 'Change the second assignment to 10 and predict both output lines.', notice: 'The first print occurs before reassignment; the second occurs after the name has been rebound.' },
    { title: '04 · Calculate from named values', goal: 'Use variables to make a calculation readable.', code: 'capacity = 12\noccupied = 7\navailable = capacity - occupied\nprint(available)', predict: 'What values are used in the subtraction, and what will available contain?', change: 'Change occupied to 9. Predict the new available value.', notice: 'Python calculates the right-hand expression before assigning the result to available.' },
    { title: '05 · Inspect the type', goal: 'Find out what kind of value a variable currently refers to.', code: 'value = 4\nprint(type(value).__name__)\nvalue = 4.5\nprint(type(value).__name__)', predict: 'Will the type name stay the same after reassignment?', change: 'Try assigning "4.5" with quotation marks. Predict the type name.', notice: 'The type belongs to the value, not permanently to the variable name. A name can later refer to a value of another type.' },
    { title: '06 · Compare = and ==', goal: 'Separate the action of assignment from the action of comparison.', code: 'score = 5\nprint(score == 5)\nprint(score == 8)', predict: 'Which comparison will be True and which will be False?', change: 'Change score to 8 and predict both results.', notice: 'Assignment uses one equals sign. Comparison uses two and returns a Boolean result.' },
    { title: '07 · Update the current value', goal: 'Trace a calculation that reads and updates the same variable.', code: 'fuel_level = 50\nfuel_level = fuel_level - 8\nprint(fuel_level)', predict: 'What value is read on the right side, and what value is assigned afterward?', change: 'Change - 8 to - 15 and predict the final value.', notice: 'Python evaluates the right side using the old value before rebinding the name.' },
    { title: '08 · Convert text before adding', goal: 'See why numeric-looking text must be converted before numeric arithmetic.', code: 'crew_text = "27"\ncrew_count = int(crew_text)\nprint(crew_count + 3)', predict: 'What type is crew_text? What type is crew_count?', change: 'Change the text to "40", then separately try "forty".', notice: 'int() converts valid integer text. Invalid numeric text raises ValueError rather than being guessed.' },
    { title: '09 · Store a true-or-false state', goal: 'Use a Boolean variable with a name that reads like a yes-or-no question.', code: 'is_dock_open = True\nprint(is_dock_open)\nprint(type(is_dock_open).__name__)', predict: 'What will the value and type name be?', change: 'Change True to False and explain what the value now communicates.', notice: 'True and False are Boolean literals. Quoting them would create strings instead.' },
    { title: '10 · Build a small status report', goal: 'Combine descriptive names, a calculation and a Boolean result.', code: 'vessel_name = "Aurora"\ncrew_size = 6\ncapacity = 10\navailable_places = capacity - crew_size\nis_ready = available_places >= 0\nprint(vessel_name)\nprint(available_places)\nprint(is_ready)', predict: 'Predict all three output lines before running the code.', change: 'Change crew_size to 12. Predict the available places and readiness result.', notice: 'The final Boolean value is calculated from the result stored in available_places. Variables let each step have a clear name.' },
  ];

  const lineByLine = [
    { line: 1, code: 'vessel_name = "Aurora"', explanation: 'Python evaluates the string "Aurora" and binds the name vessel_name to that string value. The quotes mark the text in the source code; they are not part of the displayed value.' },
    { line: 2, code: 'crew_size = 4', explanation: 'Python evaluates the integer 4 and binds the name crew_size to it. The value is a whole number, not a string.' },
    { line: 3, code: 'is_ready = True', explanation: 'Python binds is_ready to the Boolean value True. The capital T is required, and the value is not enclosed in quotation marks.' },
    { line: 4, code: 'print(vessel_name)', explanation: 'Python looks up the current value associated with vessel_name and passes it to print(), which displays Aurora.' },
    { line: 5, code: 'print(crew_size)', explanation: 'Python looks up crew_size and displays its current integer value, 4.' },
    { line: 6, code: 'print(is_ready)', explanation: 'Python looks up is_ready and displays the Boolean value True.' },
  ];

  const code = 'vessel_name = "Aurora"\ncrew_size = 4\nis_ready = True\nprint(vessel_name)\nprint(crew_size)\nprint(is_ready)';

  return {
    ...guide,
    opening: 'A program becomes useful when it can remember information and use that information again. Imagine a Harbor system that needs to remember a vessel name, count its crew, and record whether it is ready. You could type each value directly every time you need it, but that quickly becomes repetitive and confusing. Variables solve this problem by giving values meaningful names. In this lesson, we will start with one small assignment, understand every part of it, and gradually build programs that reuse and update information. You do not need any previous knowledge of variables.',
    question: 'How can a Python program give information a name, reuse it, and update it safely?',
    why: 'Without variables, a program would have to repeat values in many places. That makes code harder to read and risky to update. A variable gives a value a meaningful name, so the program can retrieve it, use it in calculations, and assign a new value when the information changes.',
    steps: [
      'Start with information the program needs to remember, such as a vessel name or crew count.',
      'Choose a descriptive name that tells a reader what the information represents.',
      'Use the assignment operator = to associate the name on the left with the value or expression on the right.',
      'Read the variable by using its name without quotation marks. Python looks up the value currently associated with that name.',
      'Reuse the same name in several expressions so you do not need to repeat the original value.',
      'Assign a new value to the same name when the information changes. This is called reassignment.',
      'Use type() to inspect the kind of value a variable currently refers to.',
      'Practise naming rules, conversions, Boolean values and None, then test your understanding with the Harbor challenge.',
    ],
    code,
    codeBreakdown: [
      { part: 'vessel_name', meaning: 'A descriptive variable name that represents the vessel’s name.' },
      { part: '=', meaning: 'The assignment operator. It binds the name on the left to the evaluated value on the right.' },
      { part: '"Aurora"', meaning: 'A string value. Quotation marks tell Python that these characters are text.' },
      { part: 'crew_size = 4', meaning: 'A second assignment. The name crew_size refers to the integer 4.' },
      { part: 'is_ready = True', meaning: 'A third assignment. The name is_ready refers to the Boolean value True.' },
      { part: 'print(vessel_name)', meaning: 'Looks up the value associated with vessel_name and displays it.' },
      { part: 'print(crew_size)', meaning: 'Looks up and displays the current crew_size value.' },
      { part: 'print(is_ready)', meaning: 'Looks up and displays the current Boolean value.' },
    ],
    whatPythonDoes: 'Python executes the assignments from top to bottom. It creates three name-to-value bindings: vessel_name refers to the string "Aurora", crew_size refers to the integer 4, and is_ready refers to the Boolean True. Each print call then looks up the current value associated with its name and displays it. The variable names are not printed unless you explicitly put those names inside quotation marks.',
    sourceVsResult: {
      source: code,
      result: 'Aurora\n4\nTrue',
      explanation: 'The source code contains assignments and print calls. The output contains the values retrieved through the variable names. The assignment lines do not display anything by themselves; the print calls produce the visible result.',
    },
    values: {
      title: 'The kinds of values variables can refer to',
      examples: [
        { code: 'crew_size = 4\nprint(type(crew_size).__name__)', explanation: '4 is an integer (int), commonly used for whole-number counts.' },
        { code: 'fuel_level = 82.5\nprint(type(fuel_level).__name__)', explanation: '82.5 is a floating-point number (float), which can represent a fractional numeric value.' },
        { code: 'vessel_name = "Aurora"\nprint(type(vessel_name).__name__)', explanation: '"Aurora" is a string (str), used for text.' },
        { code: 'is_ready = True\nprint(type(is_ready).__name__)', explanation: 'True is a Boolean (bool), used for true-or-false information.' },
        { code: 'arrival_time = None\nprint(type(arrival_time).__name__)', explanation: 'None is the special no-value object. Its type name is NoneType.' },
      ],
    },
    execution: {
      title: 'Watch Python assign and then reassign a value',
      code: 'crew_size = 4\nprint(crew_size)\ncrew_size = 6\nprint(crew_size)',
      walkthrough: [
        'Python evaluates 4 and binds crew_size to that integer.',
        'The first print call looks up crew_size and displays 4.',
        'Python evaluates 6 and rebinds crew_size to the new integer value.',
        'The second print call looks up the name again and displays 6.',
        'The program ends with crew_size referring to 6.',
      ],
    },
    experiment: {
      title: 'Predict → Run → Compare',
      instructions: 'Before running the code, write down the value you expect each print call to display. Then run it in Harbor Console. Change only the second assignment from 6 to 10, predict again, and run the revised program. Explain why the first output stays the same while the second output changes.',
      code: 'crew_size = 4\nprint(crew_size)\ncrew_size = 6\nprint(crew_size)\nprint(crew_size + 1)',
      observation: 'A variable name refers to its current value. Reassignment changes what later statements retrieve, but it does not rewrite output that was already displayed.',
    },
    breakIt: {
      title: 'Break it on purpose: misspell a variable name',
      code: 'crew_size = 4\nprint(crew_szie)',
      prompt: 'Predict why Python cannot display the value, even though you assigned a value on the line above.',
      explanation: 'The assigned name is crew_size, but the print call asks Python to look up crew_szie. Python treats these as two different identifiers. Because crew_szie has not been defined, Python raises a NameError. Repair the spelling so the name used in print matches the name that was assigned.',
    },
    commonMistakes: [
      { code: 'print("crew_size")', problem: 'The quotation marks make crew_size literal text instead of a variable lookup.', fix: 'print(crew_size)' },
      { code: '2crew = 4', problem: 'A variable name cannot begin with a digit.', fix: 'crew_2 = 4' },
      { code: 'crew-size = 4', problem: 'A hyphen is interpreted as a minus operator, not as part of a variable name.', fix: 'crew_size = 4' },
      { code: 'Crew_Size = 4\nprint(crew_size)', problem: 'Python is case-sensitive, so Crew_Size and crew_size are different names.', fix: 'crew_size = 4\nprint(crew_size)' },
      { code: 'crew_size == 4', problem: 'The double equals sign compares values; it does not assign 4 to crew_size.', fix: 'crew_size = 4' },
      { code: 'crew_count = "27"\nprint(crew_count + 3)', problem: 'The variable refers to text, so ordinary numeric addition with an integer is not valid.', fix: 'crew_count = int("27")\nprint(crew_count + 3)' },
      { code: 'is_ready = "True"', problem: 'Quotation marks make this a string, not a Boolean value.', fix: 'is_ready = True' },
      { code: 'print(available_places)\navailable_places = 5', problem: 'The name is used before it has been assigned in this execution path.', fix: 'available_places = 5\nprint(available_places)' },
    ],
    exercise: {
      title: 'Build a Harbor vessel summary',
      prompt: 'Create variables for a vessel name, crew size and capacity. Calculate how many places remain, store whether the vessel is within capacity as a Boolean, and print a short report. Then change the crew size and print the updated result.',
      answer: 'A correct solution uses descriptive names, assigns values with =, calculates remaining places from the variables, stores a Boolean comparison, and reuses the names after reassignment.',
      explanation: 'This challenge combines naming, assignment, reading values, calculations, Boolean results and reassignment. The goal is to explain how each value moves through the program, not simply to produce the final output.',
    },
    readCode: {
      title: 'Read before you run',
      code: 'capacity = 10\noccupied = 6\navailable = capacity - occupied\nprint(available)\noccupied = 8\navailable = capacity - occupied\nprint(available)',
      prompt: 'Predict both output lines. Track the values of capacity, occupied and available after every assignment.',
      answer: '4\n2',
      explanation: 'The first calculation is 10 - 6, so available becomes 4. Then occupied is reassigned to 8. The second calculation is 10 - 8, so available is rebound to 2.',
    },
    prediction: {
      question: 'Before you run this code, what does the final print display?\ncrew_size = 4\ncrew_size = crew_size + 2\nprint(crew_size)',
      options: ['4', '2', '6', 'An error'],
      correct: 2,
      explanation: 'The right side reads the current value 4 and adds 2. Python then assigns the result 6 back to crew_size, so the final print displays 6.',
    },
    quiz: quizzes[0],
    quizzes,
    examples: guide.examples,
    deepDive,
    lineByLine,
    keyTerms: [
      { term: 'Variable', meaning: 'A name that refers to a value so the program can use that value again.' },
      { term: 'Value', meaning: 'A piece of information Python can work with, such as 4, 82.5, "Aurora", True or None.' },
      { term: 'Assignment', meaning: 'The operation that evaluates the right-hand side and binds its result to the name on the left.' },
      { term: 'Identifier', meaning: 'A name used for a variable, function, class or another named item in Python.' },
      { term: 'Reassignment', meaning: 'Assigning a new value to a name that was already used.' },
      { term: 'Data type', meaning: 'The kind of value an object is, such as int, float, str or bool.' },
      { term: 'Expression', meaning: 'A piece of code Python evaluates to produce a value, such as capacity - occupied.' },
      { term: 'Conversion', meaning: 'Creating a value of another type, for example int("27") or str(3).' },
      { term: 'Boolean', meaning: 'A type with two values, True and False, used for truth states.' },
      { term: 'None', meaning: 'A special Python value representing the absence of a value.' },
      { term: 'snake_case', meaning: 'A common Python naming style that uses lowercase words separated by underscores.' },
    ],
    playgrounds,
    exercises,
    additionalExercises: exercises,
    lessonCheckpoint: {
      title: 'Before you move on',
      checks: [
        'I can explain what a variable is without describing it as a permanent box.',
        'I can explain what the single equals sign = does.',
        'I can assign a value and retrieve it by using its name.',
        'I can explain why quotation marks around a variable name change its meaning.',
        'I can reassign a variable and predict what later statements will display.',
        'I can choose clear variable names and recognise invalid identifiers.',
        'I can identify int, float, str, bool and NoneType values.',
        'I can use type() to inspect a value.',
        'I can distinguish assignment = from comparison ==.',
        'I can update a value using its current value and use += or -=.',
        'I can convert valid numeric text with int() or float() and convert a value to text with str().',
        'I can complete the Harbor vessel summary without copying the worked example unchanged.',
      ],
    },
    nextIdea: 'You can now give information meaningful names, reuse it, and update it as a program runs. The next step is learning how Python operators work with those named values to calculate, compare and make decisions.',
  } as TeachingGuide;
};


/**
 * Lesson 3 is authored as a complete beginner lesson rather than relying on
 * the generic lesson expansion. It covers readable syntax, comments,
 * indentation, identifiers, input/output and None with explicit examples,
 * exercises and quiz questions.
 */
const completeLessonThreeDepth = (guide: TeachingGuide): TeachingGuide => {
  const examples = [
    {
      title: '01 · Comments explain intent',
      code: '# Tell the next programmer what this report does\nprint("Dock report ready")',
      explanation: 'A comment is a note for a person reading the program. The # character starts a comment. Python ignores the comment during normal execution, but it still runs the print() statement on the next line.',
      whatPythonDoes: 'Python reads the first line as a comment and does not execute it. It then calls print() and displays Dock report ready.',
      output: 'Dock report ready',
      tryIt: 'Rewrite the comment in your own words. Keep the print() statement unchanged and predict whether the output will change.',
      outputExplanation: 'Only the executable print() call produces visible output. Changing a comment does not change the program result.',
    },
    {
      title: '02 · Indentation creates a block',
      code: 'is_open = True\nif is_open:\n    print("The dock is open")\n    print("You may enter")\nprint("Status check complete")',
      explanation: 'Indentation is the whitespace at the beginning of a line. After a statement such as if that ends with a colon, the indented statements form its block. Both indented print() calls belong to the if block. The final print() is not indented, so it is outside that block.',
      whatPythonDoes: 'Because is_open is True, Python executes both indented statements. It then continues to the final statement outside the block.',
      output: 'The dock is open\nYou may enter\nStatus check complete',
      tryIt: 'Change is_open to False. Predict which lines will still run.',
      outputExplanation: 'When is_open is False, Python skips the two statements in the if block but still executes the final unindented print().',
    },
    {
      title: '03 · A block can contain several levels',
      code: 'crew_count = 4\nif crew_count > 0:\n    print("Crew registered")\n    if crew_count >= 4:\n        print("Full team")\nprint("Check finished")',
      explanation: 'A nested block is a block inside another block. The inner if statement is indented inside the outer if block. Its print() statement is indented one additional level. The indentation makes the relationship visible.',
      whatPythonDoes: 'The outer condition is True, so Python enters its block. The inner condition is also True, so it prints Full team. Finally, Python prints Check finished.',
      output: 'Crew registered\nFull team\nCheck finished',
      tryIt: 'Change crew_count to 2. Predict why Crew registered remains but Full team disappears.',
      outputExplanation: 'The outer condition still passes because 2 is greater than 0. The inner condition fails because 2 is not at least 4.',
    },
    {
      title: '04 · Choose descriptive identifiers',
      code: 'vessel_name = "Aurora"\ncrew_count = 6\nprint(vessel_name)\nprint(crew_count)',
      explanation: 'An identifier is a name used for something in Python, such as a variable. Names like vessel_name and crew_count communicate what their values represent. A name such as x may be valid, but it gives a reader less information.',
      whatPythonDoes: 'Python binds vessel_name to the string Aurora and crew_count to the integer 6. The print() calls retrieve and display those values.',
      output: 'Aurora\n6',
      tryIt: 'Rename crew_count to registered_crew. Update every use of the name and run the program again.',
      outputExplanation: 'Changing a variable name consistently does not change the stored value or output. If one use is misspelled, Python may raise NameError.',
    },
    {
      title: '05 · Python keywords are reserved',
      code: 'station_name = "North Dock"\nready = True\nprint(station_name)\nprint(ready)',
      explanation: 'Python reserves certain words for the language itself. These are called keywords. Words such as if, else, for, while, class, def, return and None have special meaning and cannot be used as ordinary variable names. Use a descriptive alternative such as station_name.',
      whatPythonDoes: 'Python recognises station_name and ready as identifiers, assigns values to them, and displays those values. Neither name is a reserved keyword.',
      output: 'North Dock\nTrue',
      tryIt: 'Try changing station_name to dock_label. Keep the name consistent in the assignment and print() call.',
      outputExplanation: 'A descriptive identifier is valid as long as it follows Python naming rules and is not a reserved keyword.',
    },
    {
      title: '06 · input() receives text',
      code: 'crew_name = input("Enter crew name: ")\nprint("Welcome,", crew_name)',
      explanation: 'input() displays a prompt and waits for the user to type a response. It returns the response as a string, even if the person types digits. The returned string is assigned to crew_name and can then be used in another instruction.',
      whatPythonDoes: 'Python displays Enter crew name: and waits. If the user types Mira, input() returns the string Mira. print() then displays Welcome, Mira.',
      output: 'If the user enters Mira:\nWelcome, Mira',
      tryIt: 'Run this in Harbor Console and enter a different name. Notice that the prompt text is not part of the returned value.',
      outputExplanation: 'The exact second line depends on what the user types. input() returns text; it does not automatically create a number.',
    },
    {
      title: '07 · Convert input text before numeric work',
      code: 'crew_text = "6"\ncrew_count = int(crew_text)\nprint(crew_count + 2)\nprint(type(crew_count).__name__)',
      explanation: 'The characters "6" form a string. int() converts valid whole-number text into an integer. Once converted, Python can perform numeric arithmetic with it. This example uses a predefined string so the conversion can be tested without waiting for keyboard input.',
      whatPythonDoes: 'int("6") produces the integer 6. Python adds 2 to get 8, then type(...).__name__ displays int.',
      output: '8\nint',
      tryIt: 'Change crew_text to "12". Predict the arithmetic result and confirm the type remains int.',
      outputExplanation: 'The output is 14 followed by int because the string was converted before addition.',
    },
    {
      title: '08 · None represents no value',
      code: 'arrival_time = None\nprint(arrival_time)\nprint(arrival_time is None)\narrival_time = "09:30"\nprint(arrival_time is None)',
      explanation: 'None is a special Python value that represents the absence of a value. It is not the number zero, the Boolean False, or the text "None". A program can use None to show that information has not been supplied yet. The is operator checks whether a value is None.',
      whatPythonDoes: 'The first print displays None. The first identity check is True. After arrival_time receives the string 09:30, the final check is False.',
      output: 'None\nTrue\nFalse',
      tryIt: 'Replace "09:30" with None and predict the final line.',
      outputExplanation: 'The final line becomes True when arrival_time refers to None.',
    },
  ];

  const exercises = [
    { title: '01 · Add a useful comment', prompt: 'Write a comment explaining that the program displays a dock status. Then display exactly: DOCK READY.', hint: 'Begin the note with #. Put print() on a separate line.', expected: 'DOCK READY', starterCode: '# Explain what this program reports\n', points: 5 },
    { title: '02 · Use a comment without changing output', prompt: 'Add two comments of your own, then write code that displays exactly: SYSTEM ONLINE.', hint: 'Comments begin with # and do not appear in the output.', expected: 'SYSTEM ONLINE', starterCode: '# First useful note\n# Second useful note\n', points: 5 },
    { title: '03 · Create a correctly indented if block', prompt: 'Set is_open to True. Use an if statement to display exactly: ENTRY ALLOWED.', hint: 'Put a colon after the if condition. Indent the print() statement by four spaces.', expected: 'ENTRY ALLOWED', starterCode: 'is_open = True\nif is_open:\n    # Display the message here\n', points: 5 },
    { title: '04 · Keep code outside a block', prompt: 'Set dock_name to "North". Use an if statement to display OPEN, then display CHECK COMPLETE outside the if block. Expected output has two lines.', hint: 'The second print() must start at the left edge, not inside the if block.', expected: 'OPEN\nCHECK COMPLETE', starterCode: 'dock_name = "North"\nif dock_name == "North":\n    print("OPEN")\n', points: 5 },
    { title: '05 · Use two descriptive names', prompt: 'Create vessel_name with the value "Aurora" and crew_count with the integer 5. Print both values on separate lines.', hint: 'Use the exact variable names requested, then pass each name to print() without quotation marks.', expected: 'Aurora\n5', starterCode: '# Create the two descriptive variables\n', points: 5 },
    { title: '06 · Avoid a reserved keyword', prompt: 'Create a variable named dock_status with the value "Ready" and print it. Do not use a Python keyword as the variable name.', hint: 'dock_status is a valid identifier. Assign the string, then print the variable.', expected: 'Ready', starterCode: '# Use dock_status as the identifier\n', points: 5 },
    { title: '07 · Check a value that is not set', prompt: 'Assign None to arrival_time. Print the value, then print the result of checking arrival_time is None.', hint: 'None is written without quotation marks. Use is None for the check.', expected: 'None\nTrue', starterCode: '# Store the missing arrival time\n', points: 5 },
    { title: '08 · Distinguish None from the text None', prompt: 'Create actual_value as None and text_value as the string "None". Print the result of checking each one with is None, on separate lines.', hint: 'Only the first value is the special None object. The second is ordinary text.', expected: 'True\nFalse', starterCode: '# Create one None value and one string\n', points: 5 },
    { title: '09 · Store and display a text value', prompt: 'Create a descriptive variable named crew_name with the string value Mira. Print the value without printing the variable name itself.', hint: 'Assign the string to crew_name, then call print(crew_name) without quotation marks around the identifier.', expected: 'Mira', starterCode: '# Store a crew name\n', points: 5 },
    { title: '10 · Convert numeric text to an integer', prompt: 'Set crew_text to "7". Convert it to an integer named crew_count and print crew_count + 3.', hint: 'Use int(crew_text) before adding 3.', expected: '10', starterCode: 'crew_text = "7"\n', points: 5 },
    { title: '11 · Convert numeric text to a decimal', prompt: 'Set ticket_text to "12.5". Convert it to a float named ticket_price and print ticket_price multiplied by 2.', hint: 'Use float() for text that contains a decimal point.', expected: '25.0', starterCode: 'ticket_text = "12.5"\n', points: 5 },
    { title: '12 · Convert text before adding', prompt: 'Set crew_text to the string 4. Convert it to an integer named crew_count, add 1, and print the result.', hint: 'Use int(crew_text) to create an integer before adding 1.', expected: '5', starterCode: 'crew_text = \"4\"\n', points: 5 },
    { title: '13 · Use a descriptive name for converted input', prompt: 'Set seats_text to "18", convert it into available_seats as an integer, and print the value.', hint: 'Use int(seats_text). Keep the requested descriptive variable name.', expected: '18', starterCode: 'seats_text = "18"\n', points: 5 },
    { title: '14 · Use indentation for two statements', prompt: 'Set is_ready to True. Inside its if block, print READY and then print CHECKED. Expected output is two lines.', hint: 'Both print() calls must be indented equally beneath the if statement.', expected: 'READY\nCHECKED', starterCode: 'is_ready = True\nif is_ready:\n', points: 5 },
    { title: '15 · Use a nested block', prompt: 'Set crew_count to 4. If it is greater than zero, print CREW FOUND. Inside that block, if it is at least 4, print FULL TEAM.', hint: 'The second if is indented inside the first block. Its print() is indented one additional level.', expected: 'CREW FOUND\nFULL TEAM', starterCode: 'crew_count = 4\nif crew_count > 0:\n', points: 5 },
    { title: '16 · Show what happens when a condition is false', prompt: 'Set is_open to False. Use an if statement to print OPEN only when is_open is True. Then print CHECK COMPLETE outside the block.', hint: 'The first message should be skipped. The final print() is outside the if block.', expected: 'CHECK COMPLETE', starterCode: 'is_open = False\nif is_open:\n    print("OPEN")\n', points: 5 },
    { title: '17 · Create a clear status report', prompt: 'Create vessel_name = "Aurora", status = None, and crew_count = 3. Print the vessel name. Then use an if statement to print STATUS NOT SET when status is None. Finally print the crew count.', hint: 'Use three descriptive variables. The None check belongs in the if condition and its message must be indented.', expected: 'Aurora\nSTATUS NOT SET\n3', starterCode: '# Create the report values\n', points: 10 },
    { title: '18 · Handle blank text', prompt: 'Set dock_name to three spaces. Use dock_name.strip() in an if/else statement. Print MISSING when the cleaned name is empty; otherwise print REGISTERED.', hint: 'An empty string is false in a condition. Compare dock_name.strip() with an empty string if that is clearer.', expected: 'MISSING', starterCode: 'dock_name = "   "\n', points: 10 },
    { title: '19 · Explain the role of a comment in code', prompt: 'Write a comment that describes the next instruction, then print exactly: COMMENTS ARE IGNORED BY PYTHON.', hint: 'The comment is for the reader. The print() call creates the visible output.', expected: 'COMMENTS ARE IGNORED BY PYTHON', starterCode: '# Add a note for the next programmer\n', points: 5 },
    { title: '20 · Independent Python writing-rules mini-program', prompt: 'Create a short report with a comment, descriptive variables vessel_name = "Aurora" and arrival_time = None, and a correctly indented None check. Print the vessel name, print ARRIVAL NOT SET when arrival_time is None, and finish by printing REPORT COMPLETE.', hint: 'Plan the output first: Aurora, ARRIVAL NOT SET, REPORT COMPLETE. Keep the if body indented and the final print outside it.', expected: 'Aurora\nARRIVAL NOT SET\nREPORT COMPLETE', starterCode: '# Harbor arrival report\n', points: 10 },
  ];

  const quizzes = [
    { question: 'What does the # symbol begin in Python?', options: ['A comment', 'A string', 'A function call', 'A number'], correct: 0, explanation: 'The # symbol begins a comment. Python ignores the rest of that line during normal execution.' },
    { question: 'What does indentation determine after an if statement?', options: ['Which statements belong to the if block', 'The data type of a variable', 'The value of None', 'The number of comments'], correct: 0, explanation: 'Indentation defines the block of statements controlled by the if statement.' },
    { question: 'Which is a valid descriptive identifier?', options: ['2crew', 'crew-count', 'crew_count', 'class'], correct: 2, explanation: 'crew_count begins with a letter and uses an underscore. The other choices begin with a digit, contain a hyphen, or use a reserved keyword.' },
    { question: 'What type of value does input() return?', options: ['Always an integer', 'A string', 'Always a float', 'None'], correct: 1, explanation: 'input() returns the characters entered by the user as a string. Convert the text when numeric work is required.' },
    { question: 'Which function converts valid whole-number text to an integer?', options: ['str()', 'float()', 'int()', 'print()'], correct: 2, explanation: 'int() converts valid integer text, such as "8", into the integer 8.' },
    { question: 'Which value represents the absence of a value?', options: ['0', 'False', '"None"', 'None'], correct: 3, explanation: 'None is a special Python object representing no value. It is distinct from zero, False and the string "None".' },
    { question: 'How should a program check whether arrival_time is None?', options: ['arrival_time = None', 'arrival_time is None', 'arrival_time == "None"', 'arrival_time + None'], correct: 1, explanation: 'The conventional and clear check is arrival_time is None.' },
    { question: 'What happens to statements in an if block when its condition is False?', options: ['They run twice', 'They are skipped', 'They become comments', 'They are converted to strings'], correct: 1, explanation: 'Python skips the statements in that block and continues after the block.' },
    { question: 'Which name is a Python keyword and should not be used as an ordinary variable name?', options: ['dock_name', 'crew_count', 'return', 'arrival_time'], correct: 2, explanation: 'return is a reserved keyword used in function definitions to send a value back to the caller.' },
    { question: 'What does "  Mira  ".strip() return?', options: ['"  Mira  "', '"Mira"', 'None', 'An integer'], correct: 1, explanation: 'strip() returns a new string with leading and trailing whitespace removed.' },
  ];

  const deepDive = [
    { title: '01 · Why Python needs writing rules', body: 'A program is an instruction set. Python must be able to identify where an instruction begins and ends, which statements belong together, and which words are names versus special language words. Syntax is the set of rules that makes that possible. Consistent layout also helps people read and maintain code.', code: 'status = "READY"\nprint(status)', breakdown: [{ part: 'status', meaning: 'An identifier: a name chosen by the programmer.' }, { part: '=', meaning: 'Assignment syntax connecting the name with the value.' }, { part: '"READY"', meaning: 'A string literal.' }, { part: 'print(status)', meaning: 'A function call that retrieves and displays the value.' }], whatPythonDoes: 'Python parses the statements, performs the assignment, then evaluates the print() call. The console displays READY.', tryIt: 'Identify the name, assignment operator, value and function call in the example.' },
    { title: '02 · Comments are notes for humans', body: 'A comment explains intent, context or a decision. Start a comment with #. Python ignores the comment text when executing the program. Use comments to explain why a non-obvious decision exists; do not use them as a substitute for clear variable names or readable code.', code: '# Store the current dock status\ndock_status = "OPEN"\nprint(dock_status)', breakdown: [{ part: '#', meaning: 'Begins a comment on this line.' }, { part: 'Store the current dock status', meaning: 'A note for the person reading the source code.' }, { part: 'dock_status = "OPEN"', meaning: 'An executable assignment statement.' }], whatPythonDoes: 'Python skips the comment, assigns OPEN to dock_status, and prints OPEN.', tryIt: 'Change the comment only. Run the program and confirm the output stays the same.' },
    { title: '03 · Indentation is part of Python syntax', body: 'Many languages use braces to mark blocks. Python uses indentation. A colon introduces a block after statements such as if, for, while, def and class. The statements belonging to that block must be indented consistently. Four spaces is the common convention. Do not mix tabs and spaces in the same block.', code: 'is_ready = True\nif is_ready:\n    print("READY")\nprint("FINISHED")', breakdown: [{ part: 'if is_ready:', meaning: 'The colon announces the start of a block.' }, { part: '    print("READY")', meaning: 'Four leading spaces place this statement inside the block.' }, { part: 'print("FINISHED")', meaning: 'No indentation means this statement is outside the if block.' }], whatPythonDoes: 'When is_ready is True, Python runs READY from inside the block, then runs FINISHED after the block. If the condition is False, only FINISHED appears.', tryIt: 'Change is_ready to False and predict the output. Then move the final print into the block and compare.' },
    { title: '04 · Nested indentation shows nested decisions', body: 'A nested block is placed inside another block. Each level has its own indentation. The visual structure should match the logical structure: an inner if is part of the outer if body, and its own body is indented again. If the indentation does not match the intended structure, the code may behave differently or raise an indentation error.', code: 'crew_count = 5\nif crew_count > 0:\n    print("CREW FOUND")\n    if crew_count >= 5:\n        print("FULL CREW")', breakdown: [{ part: 'first if', meaning: 'Controls the outer block.' }, { part: 'four spaces', meaning: 'Places CREW FOUND and the inner if inside the outer block.' }, { part: 'eight spaces', meaning: 'Places FULL CREW inside the inner block.' }], whatPythonDoes: 'Python checks the outer condition first. Only if it is true does it reach the inner condition. Each condition controls only its own indented body.', tryIt: 'Change crew_count to 2. Explain which block runs and why.' },
    { title: '05 · Identifiers are names you choose', body: 'An identifier is a name used for a variable, function, class or other named object. A readable identifier describes the role of the value. Python is case-sensitive: crew_count and Crew_Count are different names. Names may contain letters, digits and underscores, but cannot begin with a digit or contain spaces or hyphens.', code: 'vessel_name = "Aurora"\ncrew_count = 5\nprint(vessel_name)\nprint(crew_count)', breakdown: [{ part: 'vessel_name', meaning: 'A valid identifier using lowercase words and an underscore.' }, { part: 'crew_count', meaning: 'A second descriptive identifier.' }, { part: 'print(vessel_name)', meaning: 'Uses the identifier without quotes so Python looks up its value.' }], whatPythonDoes: 'Python creates two bindings and displays their values. The identifier names help the reader understand the meaning of each value.', tryIt: 'Rename crew_count to registered_crew everywhere. Deliberately misspell one use and identify the resulting error.' },
    { title: '06 · Keywords belong to the language', body: 'A keyword is a word reserved by Python for a language feature. Examples include if, else, elif, for, while, def, class, return, import, True, False and None. Do not use these words as ordinary variable names. Choose a descriptive alternative such as status_value or return_time.', code: 'status_value = "READY"\nif status_value == "READY":\n    print("Proceed")', breakdown: [{ part: 'if', meaning: 'A reserved keyword that begins a conditional statement.' }, { part: 'status_value', meaning: 'A programmer-chosen identifier.' }, { part: '==', meaning: 'Compares two values; it is not a keyword.' }], whatPythonDoes: 'Python recognises if as syntax and status_value as a name. It compares the value with READY and executes the block when they match.', tryIt: 'List five keywords you recognise and create a valid variable name that describes a value related to each.' },
    { title: '07 · input() receives information as text', body: 'input(prompt) displays an optional prompt and waits for the user to enter text. When the user presses Enter, input() returns a string. Even if the user types 25, the returned value is "25". If you need to add, multiply or compare it numerically, convert it first.', code: 'crew_name = input("Crew name: ")\nprint("Welcome,", crew_name)', breakdown: [{ part: 'input("Crew name: ")', meaning: 'Displays the prompt and returns the user response as a string.' }, { part: 'crew_name =', meaning: 'Stores the returned string under a descriptive name.' }, { part: 'print()', meaning: 'Displays a message using the stored response.' }], whatPythonDoes: 'If the user enters Mira, crew_name refers to the string Mira and the output is Welcome, Mira.', tryIt: 'Run the example with two different names. Notice how the output follows the supplied input.' },
    { title: '08 · Convert text before numeric calculations', body: 'The input() function does not guess that a response should be a number. Use int() for whole-number text and float() for decimal-number text. Conversion succeeds only when the text represents a valid number for that conversion. Invalid text raises ValueError, so real programs should validate or handle user input.', code: 'crew_text = "6"\ncrew_count = int(crew_text)\nprint(crew_count + 2)', breakdown: [{ part: 'crew_text', meaning: 'A string containing the character 6.' }, { part: 'int(crew_text)', meaning: 'Converts valid whole-number text into integer 6.' }, { part: 'crew_count + 2', meaning: 'Performs numeric addition and produces 8.' }], whatPythonDoes: 'Python converts the string to an integer, adds two, and displays 8.', tryIt: 'Change the text to "12". Then try "six" and read the ValueError message.' },
    { title: '09 · None means no value is currently available', body: 'None is a special singleton object. It is commonly used when a value is missing, not yet known, or intentionally absent. None is not equivalent to 0, False or "None". Use is None to check for it. Use a different value, such as an empty string, when you mean empty text.', code: 'arrival_time = None\nprint(arrival_time is None)\narrival_time = "09:30"\nprint(arrival_time is None)', breakdown: [{ part: 'arrival_time = None', meaning: 'Records that no arrival time is currently available.' }, { part: 'is None', meaning: 'Checks whether the value is the special None object.' }, { part: 'arrival_time = "09:30"', meaning: 'Replaces the missing value with an actual time string.' }], whatPythonDoes: 'The first check is True. After the assignment to 09:30, the second check is False.', tryIt: 'Compare None, 0, False, an empty string and the string "None". Explain why they are not interchangeable.' },
    { title: '10 · Combine the writing rules in a small program', body: 'A readable program combines meaningful names, comments, correct indentation, input or known values, clear output and deliberate handling of missing information. Read the code as a human first, then trace what Python executes. Each line should have a clear purpose.', code: '# Report whether an arrival time has been provided\nvessel_name = "Aurora"\narrival_time = None\nprint(vessel_name)\nif arrival_time is None:\n    print("ARRIVAL NOT SET")\nprint("REPORT COMPLETE")', breakdown: [{ part: '# ...', meaning: 'Explains the purpose of the program.' }, { part: 'vessel_name', meaning: 'Stores the vessel label.' }, { part: 'arrival_time = None', meaning: 'Represents missing arrival information.' }, { part: 'if arrival_time is None:', meaning: 'Checks whether the information is absent.' }, { part: 'indented print()', meaning: 'Displays a message only when the condition is true.' }, { part: 'final print()', meaning: 'Runs after the conditional block.' }], whatPythonDoes: 'Python ignores the comment, assigns both values, prints Aurora, enters the if block because arrival_time is None, prints ARRIVAL NOT SET, and then prints REPORT COMPLETE.', tryIt: 'Change arrival_time to "09:30" and predict which line disappears.' },
  ];

  const playgrounds = [
    { title: 'Indentation laboratory', goal: 'See how indentation controls block membership.', code: 'is_open = True\nif is_open:\n    print("OPEN")\n    print("WELCOME")\nprint("DONE")', predict: 'Predict the three output lines before running.', change: 'Set is_open to False, then move print("DONE") into the block and compare.', notice: 'Indented statements belong to the block introduced by the if statement. The unindented statement runs after the block.' },
    { title: 'Input and conversion laboratory', goal: 'Trace the difference between text and numbers.', code: 'crew_text = "8"\ncrew_count = int(crew_text)\nprint(crew_text)\nprint(crew_count + 2)', predict: 'Predict both lines and the type of each value.', change: 'Change crew_text to "15". Then try "eight" and inspect the error.', notice: 'input() returns text. Convert valid numeric text before performing arithmetic.' },
    { title: 'None laboratory', goal: 'Represent information that has not been supplied yet.', code: 'radio_channel = None\nprint(radio_channel is None)\nradio_channel = "VHF 16"\nprint(radio_channel is None)', predict: 'Predict both Boolean results.', change: 'Try 0, False, "None" and an empty string as separate values.', notice: 'None is a distinct special value. Use is None to check for it.' },
  ];

  const keyTerms = [
    { term: 'Syntax', meaning: 'The structural rules Python uses to recognise valid instructions.' },
    { term: 'Comment', meaning: 'A human-readable note beginning with #; Python ignores it during normal execution.' },
    { term: 'Indentation', meaning: 'Whitespace at the beginning of a line. In Python it defines which statements belong to a block.' },
    { term: 'Block', meaning: 'A group of statements that belong to a construct such as if, for, while, def or class.' },
    { term: 'Identifier', meaning: 'A name chosen for a variable, function, class or another named object.' },
    { term: 'Keyword', meaning: 'A reserved word with special meaning in Python syntax, such as if, for, def or return.' },
    { term: 'input()', meaning: 'A built-in function that displays a prompt and returns the user response as a string.' },
    { term: 'print()', meaning: 'A built-in function that writes values to the output stream, usually the console.' },
    { term: 'int()', meaning: 'A built-in conversion function that creates an integer from a compatible value or numeric string.' },
    { term: 'float()', meaning: 'A built-in conversion function that creates a floating-point number from a compatible value or numeric string.' },
    { term: 'None', meaning: 'A special singleton value representing the absence of a value.' },
    { term: 'NoneType', meaning: 'The type of the None object.' },
    { term: 'ValueError', meaning: 'An exception raised when a value has the right general type but is unsuitable for the requested operation, such as int("six").' },
    { term: 'strip()', meaning: 'A string method that returns a copy with leading and trailing whitespace removed.' },
  ];

  const lessonCheckpoint = {
    title: 'Before you leave Lesson 3',
    checks: [
      'I can explain what syntax means in Python.',
      'I can write a comment and explain why it does not appear in output.',
      'I can identify which statements belong to an indented block.',
      'I can write a nested if block with consistent indentation.',
      'I can choose valid, descriptive identifiers.',
      'I can recognise common Python keywords.',
      'I know that input() returns a string.',
      'I can convert numeric text with int() or float() before calculating.',
      'I can explain why None differs from 0, False and "None".',
      'I can check for missing information with is None.',
      'I can read and repair a simple indentation or naming mistake.',
    ],
  };

  return {
    ...guide,
    opening: 'In this lesson, you will learn how to write Python so that both the interpreter and another person can understand it. We will practise comments, indentation, names, keywords, input, output and None. These are not decorative details: they are the rules that make a program valid, readable and predictable. We will take each idea slowly, inspect the code, predict the result, run it and explain what happened.',
    question: 'How do Python writing rules make code clear and executable?',
    why: 'Python uses consistent syntax and indentation to understand instructions and group blocks. Comments explain intent to people. Identifiers give values meaningful names, input() receives text, print() displays results, conversions make numeric work possible, and None represents information that is absent.',
    steps: [
      'Read the task in plain English before writing code. Identify the instruction, the data and the expected result.',
      'Use # to add a comment for the person reading the program. Remember that comments do not execute.',
      'After a block-opening statement such as if, write a colon and indent the statements that belong to the block.',
      'Choose descriptive identifiers that start with a letter or underscore and do not use reserved keywords.',
      'Use input() when a program needs a response from the person running it. Remember that the response is text.',
      'Convert numeric text with int() or float() before performing numeric calculations.',
      'Use None when a value is absent or not yet available, and check it with is None.',
      'Run the program, compare the output with your prediction, and repair one issue at a time.',
    ],
    code: '# Report whether an arrival time has been provided\nvessel_name = "Aurora"\narrival_time = None\nprint(vessel_name)\nif arrival_time is None:\n    print("ARRIVAL NOT SET")\nprint("REPORT COMPLETE")',
    whatPythonDoes: 'Python ignores the comment, assigns the vessel name and None value, prints the vessel name, evaluates the None check, executes the indented message because the condition is true, and finally prints the completion message.',
    examples,
    deepDive,
    lineByLine: [
      { line: 1, code: '# Report whether an arrival time has been provided', explanation: 'The # symbol begins a comment. Python ignores this line during normal execution; it tells a human reader what the program is for.' },
      { line: 2, code: 'vessel_name = "Aurora"', explanation: 'Python evaluates the string literal Aurora and binds the identifier vessel_name to that string value.' },
      { line: 3, code: 'arrival_time = None', explanation: 'Python binds arrival_time to the special None object. The program is recording that no arrival time is currently available.' },
      { line: 4, code: 'print(vessel_name)', explanation: 'Python looks up the current value associated with vessel_name and passes it to print(), so Aurora appears in the console.' },
      { line: 5, code: 'if arrival_time is None:', explanation: 'Python checks whether arrival_time refers to the None object. The condition is true, and the colon introduces the block.' },
      { line: 6, code: '    print("ARRIVAL NOT SET")', explanation: 'The four leading spaces place this statement inside the if block. Because the condition is true, Python executes it.' },
      { line: 7, code: 'print("REPORT COMPLETE")', explanation: 'This line is not indented, so it is outside the if block. It runs after the conditional whether the condition is true or false.' },
    ],
    keyTerms,
    playgrounds,
    exercises,
    additionalExercises: exercises,
    quizzes,
    quiz: quizzes[0],
    prediction: { question: 'Which output is produced when is_ready is False in this code?\nis_ready = False\nif is_ready:\n    print("READY")\nprint("CHECKED")', options: ['READY then CHECKED', 'CHECKED only', 'No output', 'An indentation error'], correct: 1, explanation: 'The condition is false, so Python skips the indented print("READY"). The unindented print("CHECKED") is outside the block and still runs.' },
    lessonCheckpoint,
    nextIdea: 'You can now write readable, valid Python and understand how blocks, names, input, output and missing values work. Next, we will focus on operators: the symbols and operations Python uses to calculate, compare and combine values.',
  } as TeachingGuide;
};


/**
 * Lesson 4 is a complete, authored lesson on Python operators and expressions.
 * It replaces generic scaffolding for this lesson only; other lesson entries
 * and their existing content remain unchanged.
 */
const completeLessonFourDepth = (guide: TeachingGuide): TeachingGuide => {
  const examples = [
    { title: '01 · Arithmetic operators', code: 'tickets = 3\nprice = 25\nsubtotal = tickets * price\nprint(subtotal)', explanation: 'The * symbol is the multiplication operator. It multiplies the number of tickets by the price of one ticket. The result is assigned to subtotal so it can be reused later.', whatPythonDoes: 'Python evaluates 3 * 25, obtains 75, assigns that integer to subtotal and displays 75.', output: '75', tryIt: 'Change tickets to 4. Predict the new subtotal before running the program.', outputExplanation: 'Four tickets at 25 each cost 100. Only the input value changed; the expression stayed the same.' },
    { title: '02 · Division, floor division and remainder', code: 'total_seats = 17\ncrew_per_boat = 5\nprint(total_seats / crew_per_boat)\nprint(total_seats // crew_per_boat)\nprint(total_seats % crew_per_boat)', explanation: 'The / operator performs true division and returns a floating-point result. The // operator performs floor division, giving the whole-number quotient rounded down. The % operator gives the remainder left after division.', whatPythonDoes: '17 / 5 is 3.4. 17 // 5 is 3. There are 2 seats left over, so 17 % 5 is 2.', output: '3.4\n3\n2', tryIt: 'Change total_seats to 20. Predict all three results.', outputExplanation: '20 divided by 5 is exactly 4, with no remainder. True division still displays 4.0.' },
    { title: '03 · Powers and order of operations', code: 'result = 2 + 3 ** 2 * 4\nprint(result)\nprint((2 + 3) ** 2)', explanation: 'The ** operator raises a number to a power. Python follows operator precedence: exponentiation happens before multiplication, and multiplication before addition. Parentheses can make a different grouping explicit.', whatPythonDoes: 'In the first expression, 3 ** 2 is 9, then 9 * 4 is 36, then 2 is added for 38. In the second, parentheses make 2 + 3 happen first, so 5 ** 2 is 25.', output: '38\n25', tryIt: 'Remove the parentheses from the second expression and predict the new result.', outputExplanation: 'Without parentheses, exponentiation happens before addition: 2 + 3 ** 2 becomes 2 + 9, which is 11.' },
    { title: '04 · Comparison operators produce Booleans', code: 'capacity = 12\noccupied = 9\nprint(occupied < capacity)\nprint(occupied == capacity)\nprint(occupied != 0)', explanation: 'Comparison operators compare two values. The result is a Boolean: True or False. < means less than, == means equal to, and != means not equal to. A comparison does not assign a value.', whatPythonDoes: '9 is less than 12, so the first result is True. 9 is not equal to 12, so the second is False. 9 is not zero, so the third is True.', output: 'True\nFalse\nTrue', tryIt: 'Change occupied to 12. Predict which comparison results change.', outputExplanation: 'At capacity, occupied < capacity becomes False and occupied == capacity becomes True. occupied != 0 remains True.' },
    { title: '05 · Combine conditions with and, or and not', code: 'has_ticket = True\nis_cancelled = False\nprint(has_ticket and not is_cancelled)\nprint(has_ticket or is_cancelled)\nprint(not has_ticket)', explanation: 'and is True only when both sides are true. or is True when at least one side is true. not reverses a Boolean value. These operators let a program combine decision rules.', whatPythonDoes: 'The first expression is True and True, giving True. The second is True or False, giving True. not True gives False.', output: 'True\nTrue\nFalse', tryIt: 'Change has_ticket to False and predict each line.', outputExplanation: 'The first condition becomes False, the second remains True because is_cancelled is False only, and the third becomes True.' },
    { title: '06 · Assignment is different from equality', code: 'crew_count = 4\ncrew_count = crew_count + 1\nprint(crew_count)\nprint(crew_count == 5)', explanation: 'A single equals sign = assigns the value on its right to the name on its left. Two equals signs == compare two values. In the second assignment, Python reads the current crew_count, adds one and reassigns the result.', whatPythonDoes: 'crew_count starts at 4, then becomes 5. The comparison 5 == 5 produces True.', output: '5\nTrue', tryIt: 'Change the first value to 8. Predict the printed number and comparison.', outputExplanation: 'The reassigned value becomes 9, so the comparison with 5 is False.' },
    { title: '07 · Augmented assignment', code: 'fuel = 50\nfuel += 10\nfuel -= 5\nfuel *= 2\nprint(fuel)', explanation: 'Augmented assignment combines an operation with reassignment. += adds to the current value, -= subtracts, and *= multiplies. These forms update the variable; they do not merely display a calculation.', whatPythonDoes: 'fuel changes from 50 to 60, then 55, then 110. The final print displays 110.', output: '110', tryIt: 'Change the first fuel value to 20 and trace each update.', outputExplanation: '20 becomes 30, then 25, then 50.' },
    { title: '08 · Expressions can be combined in a useful calculation', code: 'ticket_price = 25\nticket_count = 3\ndiscount = 10\ntotal = ticket_price * ticket_count - discount\nwithin_budget = total <= 70\nprint(total)\nprint(within_budget)', explanation: 'An expression can combine several operations, and its result can be used by another expression. Here multiplication calculates the ticket cost before subtraction applies the discount. A comparison then checks the result against the budget.', whatPythonDoes: 'Python calculates 25 * 3 as 75, subtracts 10 to get 65, then checks whether 65 is less than or equal to 70.', output: '65\nTrue', tryIt: 'Change discount to 0. Predict the total and the budget check.', outputExplanation: 'The total becomes 75, which is not less than or equal to 70, so the Boolean result is False.' },
  ];

  const exercises = [
    { title: '01 · Add two values', prompt: 'Create first_number = 14 and second_number = 6. Print their sum.', hint: 'Use + between the two variable names inside print().', expected: '20', starterCode: '# Create the two values\n', points: 5 },
    { title: '02 · Calculate a difference', prompt: 'Set capacity to 30 and occupied to 18. Print how many spaces remain.', hint: 'Remaining spaces = capacity - occupied.', expected: '12', starterCode: 'capacity = 30\noccupied = 18\n', points: 5 },
    { title: '03 · Multiply a price', prompt: 'A ticket costs 35 and a customer buys 4. Store the product in total and print total.', hint: 'Use the * multiplication operator.', expected: '140', starterCode: 'ticket_price = 35\nticket_count = 4\n', points: 5 },
    { title: '04 · True division', prompt: 'Print the result of dividing 22 by 4 using true division.', hint: 'Use /, not //.', expected: '5.5', starterCode: '# Divide 22 by 4\n', points: 5 },
    { title: '05 · Floor division', prompt: 'There are 23 people and each boat holds 5. Print how many completely full boats can be filled using floor division.', hint: 'Use the // operator.', expected: '4', starterCode: 'people = 23\nboat_capacity = 5\n', points: 5 },
    { title: '06 · Find the remainder', prompt: 'There are 23 people and each boat holds 5. Print how many people remain after filling all complete boats.', hint: 'The modulo operator % gives the remainder.', expected: '3', starterCode: 'people = 23\nboat_capacity = 5\n', points: 5 },
    { title: '07 · Calculate a power', prompt: 'Print 3 raised to the power of 4 using Python’s exponentiation operator.', hint: 'The exponentiation operator is **.', expected: '81', starterCode: '# Calculate 3 to the fourth power\n', points: 5 },
    { title: '08 · Use parentheses', prompt: 'Print the result of (8 + 2) * 3. Keep the parentheses in the expression.', hint: 'Python evaluates the expression inside parentheses first.', expected: '30', starterCode: '# Use parentheses to control order\n', points: 5 },
    { title: '09 · Observe precedence', prompt: 'Print 8 + 2 * 3 exactly as written, without adding parentheses.', hint: 'Multiplication happens before addition.', expected: '14', starterCode: '# Observe operator precedence\n', points: 5 },
    { title: '10 · Compare two values', prompt: 'Set crew_count to 8 and minimum_crew to 6. Print whether crew_count is greater than minimum_crew.', hint: 'Use the > comparison operator.', expected: 'True', starterCode: 'crew_count = 8\nminimum_crew = 6\n', points: 5 },
    { title: '11 · Check equality', prompt: 'Set dock_code to 42. Print whether dock_code is equal to 42 using ==.', hint: 'Equality comparison uses two equals signs.', expected: 'True', starterCode: 'dock_code = 42\n', points: 5 },
    { title: '12 · Check inequality', prompt: 'Set current_load to 9. Print whether current_load is not equal to 10.', hint: 'Use != for not equal to.', expected: 'True', starterCode: 'current_load = 9\n', points: 5 },
    { title: '13 · Combine conditions with and', prompt: 'Set has_pass = True and is_suspended = False. Print whether the person has a pass AND is not suspended.', hint: 'Combine the first variable with not is_suspended using and.', expected: 'True', starterCode: 'has_pass = True\nis_suspended = False\n', points: 5 },
    { title: '14 · Combine conditions with or', prompt: 'Set is_member = False and has_day_pass = True. Print whether either condition is true using or.', hint: 'Use the or logical operator.', expected: 'True', starterCode: 'is_member = False\nhas_day_pass = True\n', points: 5 },
    { title: '15 · Reverse a Boolean', prompt: 'Set is_closed = False. Print the opposite Boolean value using not.', hint: 'Place not before the variable name.', expected: 'True', starterCode: 'is_closed = False\n', points: 5 },
    { title: '16 · Update a value with +=', prompt: 'Start with fuel = 40. Add 15 using augmented assignment +=, then print fuel.', hint: 'Use fuel += 15.', expected: '55', starterCode: 'fuel = 40\n', points: 5 },
    { title: '17 · Apply two updates', prompt: 'Start with score = 10. Multiply it by 3 using *=, subtract 4 using -=, then print score.', hint: 'Apply the updates in the order requested.', expected: '26', starterCode: 'score = 10\n', points: 5 },
    { title: '18 · Calculate a discounted total', prompt: 'Set item_price = 18, item_count = 4 and discount = 7. Calculate price times count minus discount, then print the total.', hint: 'Use item_price * item_count - discount.', expected: '65', starterCode: 'item_price = 18\nitem_count = 4\ndiscount = 7\n', points: 5 },
    { title: '19 · Check a budget', prompt: 'Set trip_cost = 85 and budget = 100. Print whether trip_cost is less than or equal to budget.', hint: 'Use <= to include the case where both values are equal.', expected: 'True', starterCode: 'trip_cost = 85\nbudget = 100\n', points: 5 },
    { title: '20 · Final operator report', prompt: 'Set capacity = 20 and occupied = 13. Calculate available = capacity - occupied. Print available, then print whether available is greater than 5.', hint: 'Use subtraction for available and > for the Boolean comparison.', expected: '7\nTrue', starterCode: 'capacity = 20\noccupied = 13\n', points: 10 },
  ];

  const quizzes = [
    { question: 'Which operator performs exponentiation in Python?', options: ['^', '**', '//', '%%'], correct: 1, explanation: '** raises a number to a power. The ^ symbol is bitwise XOR, not exponentiation.' },
    { question: 'What is the result of 17 // 5?', options: ['3.4', '3', '2', '4'], correct: 1, explanation: 'Floor division returns the quotient rounded down. 17 divided by 5 is 3 with a remainder of 2.' },
    { question: 'What does 17 % 5 produce?', options: ['3', '3.4', '2', '5'], correct: 2, explanation: '% returns the remainder after division. Five goes into 17 three times with 2 left over.' },
    { question: 'Which symbol checks whether two values are equal?', options: ['=', '==', '!=', '>='], correct: 1, explanation: '== compares values. A single = assigns a value to a name.' },
    { question: 'What is the value of 2 + 3 * 4?', options: ['20', '14', '24', '11'], correct: 1, explanation: 'Multiplication has higher precedence than addition, so Python calculates 3 * 4 first and then adds 2.' },
    { question: 'What does the expression not True evaluate to?', options: ['True', 'False', 'None', '0'], correct: 1, explanation: 'not reverses a Boolean value, so not True is False.' },
    { question: 'When is A and B True?', options: ['When at least one is True', 'Only when both are True', 'Only when both are False', 'Whenever A is True'], correct: 1, explanation: 'and requires both operands to be truthy for the combined condition to be true.' },
    { question: 'What does += do?', options: ['Compares two values', 'Adds and reassigns the result', 'Divides and discards the result', 'Creates a comment'], correct: 1, explanation: 'x += 3 is an augmented assignment that updates x by adding 3 to its current value.' },
    { question: 'Which expression checks whether a value is less than or equal to 10?', options: ['value < 10', 'value => 10', 'value <= 10', 'value =< 10'], correct: 2, explanation: '<= means less than or equal to, including equality at the boundary.' },
    { question: 'What is the result of (2 + 3) ** 2?', options: ['13', '25', '32', '10'], correct: 1, explanation: 'Parentheses are evaluated first, giving 5. Then 5 ** 2 calculates 5 squared, which is 25.' },
  ];

  const deepDive = [
    { title: '01 · What is an operator?', body: 'An operator is a symbol or keyword that tells Python to perform an operation on one or more values. The values an operator works with are called operands. In 8 + 2, the plus sign is the operator and 8 and 2 are operands. The expression produces a result that can be printed, assigned to a variable, or used inside a larger expression.', code: 'remaining = 18 - 6\nprint(remaining)', breakdown: [{ part: '18 and 6', meaning: 'The operands: the values used by the operation.' }, { part: '-', meaning: 'The subtraction operator.' }, { part: '18 - 6', meaning: 'An expression that evaluates to 12.' }, { part: 'remaining =', meaning: 'Assignment stores the resulting value under a name.' }], whatPythonDoes: 'Python evaluates the right-hand expression first, then assigns the result to remaining.', tryIt: 'Identify the operator and operands in 20 / 4 and 7 ** 2.' },
    { title: '02 · Arithmetic operators', body: 'Arithmetic operators perform calculations. + adds, - subtracts, * multiplies, / performs true division, // performs floor division, % gives a remainder, and ** raises a value to a power. The operator you choose matters: / and // do not mean the same thing, and % is useful for checking what is left over.', code: 'a = 17\nb = 5\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(a ** 2)', breakdown: [{ part: '+', meaning: 'Addition: combines numeric values.' }, { part: '-', meaning: 'Subtraction: finds the difference.' }, { part: '*', meaning: 'Multiplication: repeats a quantity by a factor.' }, { part: '/', meaning: 'True division: returns a floating-point quotient.' }, { part: '//', meaning: 'Floor division: rounds the quotient down to the nearest whole number.' }, { part: '%', meaning: 'Modulo: returns the remainder.' }, { part: '**', meaning: 'Exponentiation: raises the left operand to the power of the right operand.' }], whatPythonDoes: 'Python applies each operator to its operands and produces a value. The exact result type can depend on the operator and operand types.', tryIt: 'Predict the results for 20 and 6 using /, // and %. Then run the code to check.' },
    { title: '03 · Comparisons produce True or False', body: 'Comparison operators test a relationship between two values. == checks equality, != checks inequality, > and < check greater or less than, and >= and <= include equality at the boundary. A comparison produces a Boolean value. It does not change either operand.', code: 'load = 12\nlimit = 12\nprint(load == limit)\nprint(load > limit)\nprint(load <= limit)', breakdown: [{ part: '==', meaning: 'True when the two values are equal.' }, { part: '!=', meaning: 'True when the two values are different.' }, { part: '>', meaning: 'True when the left value is greater.' }, { part: '<', meaning: 'True when the left value is smaller.' }, { part: '>= and <=', meaning: 'Include the equality boundary.' }], whatPythonDoes: 'Python compares the values and produces Boolean results. Since both values are 12, equality and less-than-or-equal are True, while greater-than is False.', tryIt: 'Change load to 13, then to 11. Record which comparison results change.' },
    { title: '04 · Logical operators combine conditions', body: 'and, or and not work with truth values. and requires both conditions to be true. or requires at least one condition to be true. not reverses a truth value. They are commonly used to express rules such as “the user has a ticket and the booking is active.”', code: 'has_ticket = True\nbooking_active = True\nprint(has_ticket and booking_active)\nprint(has_ticket or booking_active)\nprint(not booking_active)', breakdown: [{ part: 'and', meaning: 'Both sides must be truthy.' }, { part: 'or', meaning: 'At least one side must be truthy.' }, { part: 'not', meaning: 'Reverses the truth value.' }], whatPythonDoes: 'Python evaluates the conditions and combines their truth values. Logical operators can short-circuit: Python may not need to evaluate the second operand when the first already determines the result.', tryIt: 'Try all four combinations of True and False for has_ticket and booking_active.' },
    { title: '05 · Assignment is not comparison', body: 'A single equals sign assigns a value: crew = 4. Two equals signs compare values: crew == 4. This distinction is essential. Assignment changes which value a name refers to; comparison asks a question and produces True or False. Do not use = when you mean to test equality.', code: 'crew = 4\ncrew = crew + 1\nprint(crew)\nprint(crew == 5)', breakdown: [{ part: 'crew = 4', meaning: 'Assigns the integer 4 to the name crew.' }, { part: 'crew = crew + 1', meaning: 'Reads the current value, adds one, then reassigns the result.' }, { part: 'crew == 5', meaning: 'Compares the current value with 5 and returns True or False.' }], whatPythonDoes: 'crew becomes 5 after the second assignment. The final comparison returns True.', tryIt: 'Change the starting value to 10 and predict the final value and comparison.' },
    { title: '06 · Operator precedence', body: 'When an expression contains several operators, Python follows precedence rules to decide which operation happens first. Parentheses are evaluated first. Exponentiation comes before multiplication and division; multiplication, division, floor division and modulo come before addition and subtraction. Comparisons and logical operations follow their own precedence levels. Use parentheses when they make your intention clearer.', code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(2 ** 3 ** 2)', breakdown: [{ part: '2 + 3 * 4', meaning: 'Multiplication happens first, producing 14.' }, { part: '(2 + 3) * 4', meaning: 'Parentheses force addition first, producing 20.' }, { part: '2 ** 3 ** 2', meaning: 'Exponentiation groups from right to left, so this is 2 ** (3 ** 2), producing 512.' }], whatPythonDoes: 'Python follows its precedence and associativity rules. Parentheses can make a grouping explicit and reduce ambiguity for readers.', tryIt: 'Predict 10 - 2 * 3 and (10 - 2) * 3. Explain why the results differ.' },
    { title: '07 · Augmented assignment updates a variable', body: 'Augmented assignment combines an operation with assignment. +=, -=, *=, /=, //=, %= and **= update a variable using its current value. For simple numeric variables, x += 2 has the same practical result as x = x + 2. It is a compact way to update counters, totals and measurements.', code: 'score = 10\nscore += 5\nscore *= 2\nscore -= 4\nprint(score)', breakdown: [{ part: 'score += 5', meaning: 'Adds 5 to the current score and stores the result.' }, { part: 'score *= 2', meaning: 'Multiplies the current score by 2 and stores the result.' }, { part: 'score -= 4', meaning: 'Subtracts 4 from the current score and stores the result.' }], whatPythonDoes: 'The score changes from 10 to 15, then 30, then 26. Each augmented assignment updates the same variable.', tryIt: 'Write down the value after every line before running the program.' },
    { title: '08 · Expressions can be stored and reused', body: 'An expression is a combination of values, names, operators and sometimes function calls that Python can evaluate to produce a value. You can assign an expression to a variable, print it directly, or use it as part of another expression. Breaking a long calculation into meaningful variables often makes code easier to read and debug.', code: 'price = 24\nquantity = 3\nsubtotal = price * quantity\ntax = 6\ntotal = subtotal + tax\nprint(subtotal)\nprint(total)', breakdown: [{ part: 'price * quantity', meaning: 'Calculates the subtotal.' }, { part: 'subtotal =', meaning: 'Stores that calculation for reuse.' }, { part: 'subtotal + tax', meaning: 'Combines the stored subtotal and tax.' }, { part: 'total =', meaning: 'Stores the final expression result.' }], whatPythonDoes: 'Python calculates the subtotal as 72, adds 6 to produce 78, then displays both values.', tryIt: 'Change quantity to 4 and trace which later values depend on it.' },
    { title: '09 · Common operator mistakes', body: 'A common mistake is confusing = with ==. Another is using / when a whole-number quotient is required, or using // when the fractional part matters. Forgetting operator precedence can also produce a valid but unexpected answer. Finally, comparisons and logical expressions produce Booleans; they do not automatically print messages or change the values being compared.', code: 'items = 17\nboxes = 5\nprint(items // boxes)\nprint(items % boxes)\nprint(items == 17)', breakdown: [{ part: '//', meaning: 'Use when you need the floor quotient.' }, { part: '%', meaning: 'Use when you need the remainder.' }, { part: '==', meaning: 'Use when you need to compare for equality.' }], whatPythonDoes: 'The code prints 3 full boxes, 2 remaining items and True for the equality comparison.', tryIt: 'For each operator, write one incorrect use and then correct it.' },
    { title: '10 · Build a complete calculation and decision', body: 'Real programs combine arithmetic, assignment and comparison. First calculate a value, store it under a meaningful name, and then compare it with a rule such as a budget or capacity. This keeps each step visible and makes the final decision easier to explain.', code: 'capacity = 20\noccupied = 13\navailable = capacity - occupied\ncan_accept_group = available >= 5\nprint(available)\nprint(can_accept_group)', breakdown: [{ part: 'capacity - occupied', meaning: 'Calculates how many places remain.' }, { part: 'available =', meaning: 'Stores the calculation result.' }, { part: 'available >= 5', meaning: 'Checks whether at least five places remain.' }, { part: 'can_accept_group =', meaning: 'Stores the Boolean decision for later use.' }], whatPythonDoes: 'Python calculates 7 available places, checks whether 7 is at least 5, stores True, and prints both results.', tryIt: 'Change occupied to 16. Predict the available places and whether the group can be accepted.' },
  ];

  const keyTerms = [
    { term: 'Operator', meaning: 'A symbol or keyword that tells Python to perform an operation on one or more operands.' },
    { term: 'Operand', meaning: 'A value or expression that an operator acts on.' },
    { term: 'Expression', meaning: 'A combination of values, names, operators and calls that Python evaluates to produce a value.' },
    { term: 'Arithmetic operator', meaning: 'An operator used for numeric calculations, such as +, -, *, /, //, %, and **.' },
    { term: 'True division (/)', meaning: 'Division that produces a floating-point quotient.' },
    { term: 'Floor division (//)', meaning: 'Division that rounds the quotient down to the nearest integer value.' },
    { term: 'Modulo (%)', meaning: 'The operator that returns the remainder after division.' },
    { term: 'Exponentiation (**)', meaning: 'The operator that raises the left operand to the power of the right operand.' },
    { term: 'Comparison operator', meaning: 'An operator such as ==, !=, <, >, <= or >= that compares values and produces a Boolean result.' },
    { term: 'Boolean', meaning: 'One of Python’s two truth values: True or False.' },
    { term: 'Logical operator', meaning: 'and, or or not; used to combine or reverse truth values.' },
    { term: 'Assignment (=)', meaning: 'An instruction that binds a name to the value produced by the right-hand expression.' },
    { term: 'Equality (==)', meaning: 'A comparison that checks whether two values are equal.' },
    { term: 'Augmented assignment', meaning: 'A compact update such as += or *= that performs an operation and assigns the result.' },
    { term: 'Operator precedence', meaning: 'The rules that determine which operators are evaluated first in a combined expression.' },
    { term: 'Associativity', meaning: 'The rule that determines grouping when operators of the same precedence appear together.' },
  ];

  const playgrounds = [
    { title: 'Arithmetic operator workbench', goal: 'Compare division, floor division and remainder.', code: 'items = 29\nper_box = 6\nprint(items / per_box)\nprint(items // per_box)\nprint(items % per_box)', predict: 'Predict the three results before running.', change: 'Change items to 30, then 31. Compare the quotient and remainder.', notice: '/ gives a decimal quotient, // gives the floor quotient, and % gives the remainder.' },
    { title: 'Precedence workbench', goal: 'See how parentheses change grouping.', code: 'print(5 + 2 * 3 ** 2)\nprint((5 + 2) * 3 ** 2)\nprint((5 + 2 * 3) ** 2)', predict: 'Write down each predicted answer first.', change: 'Move one pair of parentheses and explain which operation is performed first.', notice: 'Parentheses and operator precedence determine how a combined expression is evaluated.' },
    { title: 'Comparison and logic workbench', goal: 'Build a Boolean decision from several conditions.', code: 'has_pass = True\nage = 19\naccount_active = True\nprint(has_pass and age >= 18 and account_active)', predict: 'Predict the result, then change one condition at a time.', change: 'Try age = 17, has_pass = False and account_active = False separately.', notice: 'The combined result is True only when every condition joined by and is true.' },
    { title: 'Augmented assignment workbench', goal: 'Trace how a variable changes after each update.', code: 'points = 10\npoints += 4\npoints *= 2\npoints -= 3\nprint(points)', predict: 'Record points after every statement.', change: 'Replace one augmented assignment with its longer equivalent form.', notice: 'Each augmented assignment uses the current value and stores an updated value.' },
  ];

  const lessonCheckpoint = {
    title: 'Before you leave Lesson 4',
    checks: [
      'I can explain what an operator, operand and expression are.',
      'I can use +, -, * and ** for arithmetic.',
      'I understand the difference between /, // and %.',
      'I can compare values with ==, !=, <, >, <= and >=.',
      'I can combine conditions using and, or and not.',
      'I know the difference between assignment = and equality ==.',
      'I can explain operator precedence and use parentheses to make grouping clear.',
      'I can update a variable with augmented assignment operators.',
      'I can store an expression result and reuse it in another calculation.',
      'I can test a calculation against a practical rule such as a budget or capacity.',
    ],
  };

  const code = 'ticket_price = 25\nticket_count = 3\ndiscount = 10\ntotal = ticket_price * ticket_count - discount\nwithin_budget = total <= 70\nprint(total)\nprint(within_budget)';
  const lineByLine = [
    { line: 1, code: 'ticket_price = 25', explanation: 'Python evaluates the integer literal 25 and assigns it to the descriptive name ticket_price.' },
    { line: 2, code: 'ticket_count = 3', explanation: 'Python assigns the integer 3 to ticket_count. This records how many tickets are being purchased.' },
    { line: 3, code: 'discount = 10', explanation: 'Python assigns 10 to discount. This value will be subtracted from the ticket subtotal.' },
    { line: 4, code: 'total = ticket_price * ticket_count - discount', explanation: 'Python looks up the two variable values, multiplies 25 by 3 to get 75, then subtracts 10 to get 65. The final result is assigned to total.' },
    { line: 5, code: 'within_budget = total <= 70', explanation: 'Python compares 65 with 70. Because 65 is less than or equal to 70, the expression produces True, which is assigned to within_budget.' },
    { line: 6, code: 'print(total)', explanation: 'Python retrieves the value 65 from total and displays it.' },
    { line: 7, code: 'print(within_budget)', explanation: 'Python retrieves the Boolean value True and displays it.' },
  ];

  return {
    ...guide,
    opening: 'In this lesson, you will learn how Python performs calculations, compares values and combines conditions. The symbols that tell Python what to do are called operators. We will start with simple arithmetic, then learn division and remainders, comparisons, logical operators, assignment, precedence and augmented assignment. You will trace every expression, predict its result and use the result in a practical decision. You do not need to memorise the symbols immediately; focus on what each operation does and why you would use it.',
    question: 'How can Python operators calculate values and make decisions?',
    why: 'Operators let Python calculate, compare and combine values. Arithmetic operators produce numeric results, comparison operators produce Boolean results, logical operators combine conditions, and assignment stores calculated results under names. Operator precedence determines the order of operations, while parentheses make grouping explicit.',
    steps: [
      'Identify the operands: the values or names that an operation will use.',
      'Choose the operator that matches the task, such as addition, multiplication, division or comparison.',
      'Read the complete expression and check whether Python precedence changes the order you expect.',
      'Use parentheses when you want to make the intended grouping explicit.',
      'Remember that = assigns a value, while == compares two values.',
      'Use comparison operators when you need a True or False answer.',
      'Combine conditions with and, or and not when a decision has more than one rule.',
      'Store useful expression results in descriptive variables so later instructions can reuse them.',
      'Use augmented assignment when you want to update a variable using its current value.',
      'Predict the result, run the code and explain how Python reached the answer.',
    ],
    code,
    whatPythonDoes: 'Python multiplies the ticket price by the ticket count, subtracts the discount, compares the total with the budget, stores the Boolean result and displays both values.',
    examples,
    deepDive,
    lineByLine,
    keyTerms,
    playgrounds,
    exercises,
    additionalExercises: exercises,
    quizzes,
    quiz: quizzes[0],
    prediction: { question: 'What does 23 % 5 evaluate to?', options: ['4', '3', '4.6', '5'], correct: 1, explanation: 'The modulo operator returns the remainder. Five fits into 23 four times, which uses 20, leaving a remainder of 3.' },
    lessonCheckpoint,
    nextIdea: 'You can now calculate with Python, compare values and combine conditions. Next, you will work more deeply with strings: the text values used for names, messages, labels and other information.',
  } as TeachingGuide;
};



/**
 * Lesson 5 is a complete, authored lesson on Python strings.
 * It replaces generic scaffolding for this lesson only.
 */
const completeLessonFiveDepth = (guide: TeachingGuide): TeachingGuide => {
  const examples = [
    { title: '01 · Create text and display it', code: 'vessel_name = "Sea Explorer"\nmessage = "Welcome aboard"\nprint(vessel_name)\nprint(message)', explanation: 'A string is text surrounded by matching quotation marks. Python accepts single or double quotes for ordinary strings. The variable names refer to the string objects, and print() displays their contents without the quotation marks.', whatPythonDoes: 'Python creates two string values, assigns them to vessel_name and message, then displays each value on its own line.', output: 'Sea Explorer\nWelcome aboard', tryIt: 'Change the vessel name and the message. Keep the quotation marks balanced.', outputExplanation: 'The printed text changes because the values assigned to the variables changed.' },
    { title: '02 · Use single and double quotes', code: 'port = "Kochi"\nannouncement = \'The captain said "Welcome!"\'\nprint(port)\nprint(announcement)', explanation: 'A string can begin and end with single quotes or double quotes. Choose the outer quote style that makes the text easiest to write. In the second string, double quotes can appear inside because the string is surrounded by single quotes.', whatPythonDoes: 'Python recognises the matching outer quotes as the string boundary and keeps the inner double quotes as part of the text.', output: 'Kochi\nThe captain said "Welcome!"', tryIt: 'Write a string containing the phrase It is ready. Use double quotes around the whole string.', outputExplanation: 'The apostrophe remains ordinary text when the string uses double quotes as its delimiters.' },
    { title: '03 · Count characters with len()', code: 'dock_code = "HARBOR"\nprint(len(dock_code))\nprint(len("Sea Port"))', explanation: 'len() returns the number of characters in a string. Spaces count as characters too. The result is an integer, so it can be stored, compared or used in a calculation.', whatPythonDoes: 'HARBOR contains six characters. Sea Port contains eight characters because the space between the words is counted.', output: '6\n8', tryIt: 'Count the characters in "Python Practice", including the space.', outputExplanation: 'Python has six letters, the space is one character, and Practice has eight letters: 15 in total.' },
    { title: '04 · Index one character', code: 'word = "HARBOR"\nprint(word[0])\nprint(word[1])\nprint(word[5])', explanation: 'Indexing selects one character by its position. Python starts counting at index 0, not 1. Therefore the first character is at index 0, and the sixth character in a six-character string is at index 5.', whatPythonDoes: 'Python retrieves H, A and R from positions 0, 1 and 5 respectively.', output: 'H\nA\nR', tryIt: 'Use indexing to print the third character of "PYTHON".', outputExplanation: 'The third character is at index 2, so PYTHON[2] produces T.' },
    { title: '05 · Use negative indexes', code: 'vessel = "HARBOR"\nprint(vessel[-1])\nprint(vessel[-2])', explanation: 'Negative indexes count from the end of a string. Index -1 means the final character, -2 means the character before the final one, and so on.', whatPythonDoes: 'Python counts backward from the end and displays R, then O.', output: 'R\nO', tryIt: 'Print the last character of "PYTHON" using a negative index.', outputExplanation: 'The last character is N, and index -1 selects it.' },
    { title: '06 · Take a slice of text', code: 'language = "PYTHON"\nprint(language[0:2])\nprint(language[2:5])\nprint(language[:3])\nprint(language[3:])', explanation: 'Slicing selects a range of characters. The start position is included, but the stop position is excluded. Leaving out the start means begin at the beginning; leaving out the stop means continue to the end.', whatPythonDoes: 'The slices select PY, THO, PYT and HON. The original string is not changed.', output: 'PY\nTHO\nPYT\nHON', tryIt: 'Select the characters TH from PYTHON using a slice.', outputExplanation: 'T is at index 2 and H is at index 3. The stop is exclusive, so [2:4] selects TH.' },
    { title: '07 · Strings are immutable', code: 'status = "READY"\n# This creates a new string and assigns it to status.\nstatus = "R" + status[1:]\nprint(status)', explanation: 'Strings are immutable: you cannot replace one character inside an existing string by assigning to an index. You can create a new string using concatenation or slicing, then assign that new string to a variable.', whatPythonDoes: 'Python takes the first character R, joins it to the slice EADY, creates the new string READY and binds status to it.', output: 'READY', tryIt: 'Create a new string from "HARBOR" that changes the first character to C.', outputExplanation: 'Combine "C" with the slice starting at index 1 to create "CARBOR". The original string object is not edited in place.' },
    { title: '08 · Transform text and build an f-string', code: 'name = "mira"\nrole = "navigator"\nprint(name.upper())\nprint(role.capitalize())\nprint(f"{name.title()} is the {role}.")', explanation: 'String methods such as upper(), lower(), title() and capitalize() return transformed strings. An f-string begins with f and places expressions inside curly braces, allowing values to be inserted into a larger string.', whatPythonDoes: 'Python creates uppercase and capitalized versions, then evaluates the expressions inside the f-string and inserts their results.', output: 'MIRA\nNavigator\nMira is the navigator.', tryIt: 'Create an f-string that prints: Welcome, Mira! Use a variable named name.', outputExplanation: 'The f-string evaluates {name} and inserts the value stored in that variable.' },
  ];

  const exercises = [
    { title: '01 · Store a message', prompt: 'Create a variable named message containing the string "Harbor online". Print message.', hint: 'Assign the quoted text to the variable, then use print(message).', expected: 'Harbor online', starterCode: '# Create and print message\n', points: 5 },
    { title: '02 · Join two strings', prompt: 'Create first = "Python" and second = "Practice". Print them joined with one space between them.', hint: 'Use + to concatenate strings and include " " between the two words.', expected: 'Python Practice', starterCode: 'first = "Python"\nsecond = "Practice"\n', points: 5 },
    { title: '03 · Count a string', prompt: 'Print the number of characters in the string "Dockside".', hint: 'Pass the string to len().', expected: '8', starterCode: '# Count the characters\n', points: 5 },
    { title: '04 · First character', prompt: 'Set code = "HARBOR". Print its first character using an index.', hint: 'The first character is at index 0.', expected: 'H', starterCode: 'code = "HARBOR"\n', points: 5 },
    { title: '05 · Last character', prompt: 'Set code = "HARBOR". Print its last character using a negative index.', hint: 'The final character uses index -1.', expected: 'R', starterCode: 'code = "HARBOR"\n', points: 5 },
    { title: '06 · Slice a prefix', prompt: 'Set language = "PYTHON". Print only the first three characters using slicing.', hint: 'The start is included and the stop is excluded.', expected: 'PYT', starterCode: 'language = "PYTHON"\n', points: 5 },
    { title: '07 · Slice the middle', prompt: 'Set language = "PYTHON". Print "THO" using a slice.', hint: 'T is at index 2; the stop position must be 5.', expected: 'THO', starterCode: 'language = "PYTHON"\n', points: 5 },
    { title: '08 · Convert to uppercase', prompt: 'Set status = "ready". Print an uppercase version using a string method.', hint: 'Call the upper() method with parentheses.', expected: 'READY', starterCode: 'status = "ready"\n', points: 5 },
    { title: '09 · Convert to lowercase', prompt: 'Set port = "KOCHI". Print a lowercase version using a string method.', hint: 'Use lower().', expected: 'kochi', starterCode: 'port = "KOCHI"\n', points: 5 },
    { title: '10 · Capitalize a name', prompt: 'Set name = "mira". Print the capitalized version.', hint: 'Use capitalize() to uppercase the first character and lowercase the remaining characters.', expected: 'Mira', starterCode: 'name = "mira"\n', points: 5 },
    { title: '11 · Remove surrounding spaces', prompt: 'Set raw_name = "  Mira  ". Print the value after removing spaces from both ends.', hint: 'Use strip(). It does not remove spaces between words.', expected: 'Mira', starterCode: 'raw_name = "  Mira  "\n', points: 5 },
    { title: '12 · Replace part of a string', prompt: 'Set announcement = "Dock closed". Replace "closed" with "open" and print the returned string.', hint: 'Use replace(old, new).', expected: 'Dock open', starterCode: 'announcement = "Dock closed"\n', points: 5 },
    { title: '13 · Check whether text starts with', prompt: 'Set filename = "report.csv". Print whether it starts with "report".', hint: 'Use startswith(). The result is a Boolean.', expected: 'True', starterCode: 'filename = "report.csv"\n', points: 5 },
    { title: '14 · Find a substring', prompt: 'Set message = "Welcome aboard". Print the index where "aboard" begins.', hint: 'Use find(). The first character is index 0.', expected: '8', starterCode: 'message = "Welcome aboard"\n', points: 5 },
    { title: '15 · Build an f-string', prompt: 'Create name = "Mira" and print exactly: Welcome, Mira! Use an f-string.', hint: 'Start the string with f and place {name} where the value belongs.', expected: 'Welcome, Mira!', starterCode: 'name = "Mira"\n', points: 5 },
    { title: '16 · Escape a newline', prompt: 'Print "Dock" and "Ready" on separate lines using one string and the newline escape sequence.', hint: 'The escape sequence is \\n.', expected: 'Dock\nReady', starterCode: '# Use one print call\n', points: 5 },
    { title: '17 · Repeat a string', prompt: 'Print the string "Go! " repeated three times using the * operator.', hint: 'A string multiplied by an integer repeats the string.', expected: 'Go! Go! Go! ', starterCode: '# Repeat the string\n', points: 5 },
    { title: '18 · Split a sentence', prompt: 'Set route = "north east west". Split it on spaces and print the resulting list.', hint: 'Use split() with no argument to split on whitespace.', expected: "['north', 'east', 'west']", starterCode: 'route = "north east west"\n', points: 5 },
    { title: '19 · Join a list of words', prompt: 'Create parts = ["Harbor", "is", "ready"]. Join the words with one space and print the result.', hint: 'The separator string calls join(parts).', expected: 'Harbor is ready', starterCode: 'parts = ["Harbor", "is", "ready"]\n', points: 5 },
    { title: '20 · Create a formatted report', prompt: 'Create vessel = "Aurora" and status = "ready". Use an f-string to print exactly: Aurora: ready', hint: 'Place both variable names inside curly braces in the f-string.', expected: 'Aurora: ready', starterCode: 'vessel = "Aurora"\nstatus = "ready"\n', points: 5 },
  ].map((exercise) => ({
    ...exercise,
    correctExplanation: `Correct. Your output matches the requested string operation and result.`,
    incorrectExplanation: `Check the exact requested output, quotation marks, index or slice boundaries, and method spelling. Remember that string methods return a new string rather than changing the original string in place.`,
  }));

  const quizzes = [
    { question: 'What is a string in Python?', options: ['A sequence of characters', 'A whole number', 'A comparison operator', 'A loop'], correct: 0, explanation: 'A string stores text as an ordered sequence of characters.' },
    { question: 'What is the index of the first character in a string?', options: ['1', '0', '-1', 'It has no index'], correct: 1, explanation: 'Python uses zero-based indexing, so the first character is at index 0.' },
    { question: 'What does word[-1] select?', options: ['The first character', 'The second character', 'The final character', 'The whole string'], correct: 2, explanation: 'Negative index -1 selects the final character.' },
    { question: 'In text[2:5], which positions are included?', options: ['2, 3 and 4', '2, 3, 4 and 5', 'Only 2 and 5', '0 through 5'], correct: 0, explanation: 'A slice includes its start and excludes its stop.' },
    { question: 'What does len("Sea Port") return?', options: ['7', '8', '9', 'The number of words'], correct: 1, explanation: 'The space is also a character, so the string contains eight characters.' },
    { question: 'What does immutability mean for strings?', options: ['Strings cannot be printed', 'Strings cannot contain spaces', 'An existing string cannot be changed in place', 'Strings cannot be assigned to variables'], correct: 2, explanation: 'String operations create new strings; they do not modify an existing string object in place.' },
    { question: 'Which method returns an uppercase version?', options: ['upper()', 'uppercase()', 'capital()', 'to_upper'], correct: 0, explanation: 'upper() returns a new string with cased letters converted to uppercase.' },
    { question: 'What does "ha" * 3 produce?', options: ['ha3', 'hahaha', 'ha ha ha', 'An error'], correct: 1, explanation: 'Multiplying a string by an integer repeats its contents that many times.' },
    { question: 'What is the purpose of an f-string?', options: ['To freeze a string', 'To insert evaluated values into text', 'To count characters', 'To convert text to a list'], correct: 1, explanation: 'An f-string evaluates expressions inside curly braces and inserts their values into the resulting string.' },
    { question: 'What does strip() normally remove?', options: ['Every space in the string', 'Only the first character', 'Whitespace from both ends', 'All punctuation'], correct: 2, explanation: 'strip() removes leading and trailing whitespace, but it keeps spaces between words.' },
  ];

  const deepDive = [
    { title: '1 · What text means to Python', body: 'A string is Python’s built-in type for text. Names, labels, messages, commands and file paths are all commonly represented as strings. A string is written between matching quotation marks. The quotation marks tell Python where the text begins and ends; they are not part of the stored text itself.', code: 'vessel = "Aurora"\nmessage = \'Welcome aboard\'\nprint(vessel)\nprint(message)', breakdown: [{ part: 'quotation marks', meaning: 'Mark the beginning and end of a string literal.' }, { part: 'string value', meaning: 'The actual sequence of characters stored by Python.' }, { part: 'variable name', meaning: 'A name that refers to the string value.' }], whatPythonDoes: 'Python creates each string value, assigns it to its variable name, then print() displays the characters.', tryIt: 'Create a string containing your favourite programming language and print it.' },
    { title: '2 · Single quotes and double quotes', body: 'Python allows both single-quoted and double-quoted strings. The opening and closing quote must match. Choosing the outer quote style can make a sentence easier to write when it contains an apostrophe or quotation marks. Triple quotes can also represent strings spanning multiple lines.', code: 'message = "It is ready"\nquote = \'The guide said "Go!"\'\nprint(message)\nprint(quote)', breakdown: [{ part: 'matching delimiters', meaning: 'The same quote character must open and close the string.' }, { part: 'inner quotation marks', meaning: 'A different quote character can appear inside without ending the string.' }], whatPythonDoes: 'Python reads the selected outer quotes as delimiters and includes the inner characters in the string value.', tryIt: 'Write the sentence She said "Hello" using single quotes around the complete string.' },
    { title: '3 · Strings have length', body: 'Use len(text) to find how many characters a string contains. Letters, digits, punctuation and spaces all count. The result is an integer. This is useful when validating a code, checking a message length or deciding whether a text field is empty.', code: 'port = "Sea Port"\nprint(len(port))\nprint(len(""))', breakdown: [{ part: 'len()', meaning: 'A built-in function that returns the number of items in a sequence.' }, { part: 'space', meaning: 'A space is a character and contributes one to the length.' }, { part: 'empty string', meaning: 'A string with no characters has length zero.' }], whatPythonDoes: 'Python counts eight characters in Sea Port and zero characters in the empty string.', tryIt: 'Predict the length of "Python 3" before running len() on it.' },
    { title: '4 · Indexing starts at zero', body: 'Every character in a string has a position called an index. Python starts at zero: the first character is at index 0, the second at index 1, and so on. Asking for an index outside the valid range raises an IndexError, so the length of a string matters when choosing a position.', code: 'language = "PYTHON"\nprint(language[0])\nprint(language[2])\nprint(language[5])', breakdown: [{ part: 'index 0', meaning: 'The first character.' }, { part: 'index 2', meaning: 'The third character.' }, { part: 'index 5', meaning: 'The sixth character in this six-character string.' }], whatPythonDoes: 'Python retrieves the character at each requested position and displays P, T and N.', tryIt: 'Use an index to retrieve the fourth character of "HARBOR".' },
    { title: '5 · Negative indexes count backward', body: 'A negative index counts from the end of a string. This is convenient when you need the final character without first calculating the string length. -1 means the last character, -2 means the one before it, and so forth.', code: 'code = "HARBOR"\nprint(code[-1])\nprint(code[-3])', breakdown: [{ part: '-1', meaning: 'The final character.' }, { part: '-3', meaning: 'The third character from the end.' }], whatPythonDoes: 'Python counts backward from the end and displays R and B.', tryIt: 'Print the second-to-last character of "PYTHON".' },
    { title: '6 · Slicing selects a range', body: 'Slicing extracts part of a string using text[start:stop]. The start index is included and the stop index is excluded. This stop-before rule makes adjacent slices easy to join: text[:3] and text[3:] cover the whole string without overlapping. You may omit either boundary.', code: 'word = "PYTHON"\nprint(word[0:2])\nprint(word[2:5])\nprint(word[:3])\nprint(word[3:])', breakdown: [{ part: 'start', meaning: 'The first index to include.' }, { part: 'stop', meaning: 'The index where the slice ends, but this character is not included.' }, { part: 'omitted boundary', meaning: 'An omitted start or stop means use the beginning or end.' }], whatPythonDoes: 'Python creates new strings from the selected ranges: PY, THO, PYT and HON.', tryIt: 'Extract "ARB" from "HARBOR" using a slice.' },
    { title: '7 · Strings cannot be edited in place', body: 'Strings are immutable. This means you cannot assign a new character to text[0]. Python raises a TypeError if you try. Instead, build a new string using concatenation, slicing or a string method, then assign that new value to a variable if you want to use it under the same name.', code: 'status = "READY"\nupdated = "S" + status[1:]\nprint(status)\nprint(updated)', breakdown: [{ part: 'status', meaning: 'The original string remains unchanged.' }, { part: 'status[1:]', meaning: 'A slice containing every character after the first.' }, { part: 'updated', meaning: 'A newly created string assigned to another name.' }], whatPythonDoes: 'Python keeps READY intact and creates a separate string SEADY from the new first character and the original suffix.', tryIt: 'Create a new string from "HARBOR" that begins with C, without trying to assign to an index.' },
    { title: '8 · String methods transform text', body: 'Methods are operations accessed using a dot after a value. upper(), lower(), title(), capitalize(), strip(), replace(), startswith() and find() are useful string methods. Most return a result rather than modifying the original string. Read the method name and its arguments to understand what it will do.', code: 'raw = "  harbor ready  "\nclean = raw.strip()\nprint(clean.upper())\nprint(clean.replace("ready", "open"))', breakdown: [{ part: 'strip()', meaning: 'Returns a string without whitespace at the beginning and end.' }, { part: 'upper()', meaning: 'Returns a version with cased letters uppercase.' }, { part: 'replace(old, new)', meaning: 'Returns a version where matching old text is replaced.' }], whatPythonDoes: 'Python creates cleaned and transformed string values, then displays the results. The original raw string remains unchanged.', tryIt: 'Use replace() to change "closed" to "open" in "Dock closed".' },
    { title: '9 · Split and join text', body: 'split() breaks one string into a list of smaller strings. With no argument, it splits on runs of whitespace. join() does the reverse: a separator string joins an iterable of strings into one string. The separator belongs before the dot, which can feel unusual at first.', code: 'route = "north east west"\nparts = route.split()\nprint(parts)\nprint(" → ".join(parts))', breakdown: [{ part: 'split()', meaning: 'Turns one string into a list of pieces.' }, { part: 'list of strings', meaning: 'Each word is a separate string element.' }, { part: 'separator.join(parts)', meaning: 'Places the separator between each item and returns one string.' }], whatPythonDoes: 'Python creates a list containing three words, then joins them with an arrow separator.', tryIt: 'Split "red,green,blue" using a comma, then join the resulting pieces using " | ".' },
    { title: '10 · Format dynamic text with f-strings', body: 'An f-string lets you place variable values and expressions directly inside a string. Put the letter f before the opening quote and surround each expression with curly braces. F-strings are especially useful for readable messages and reports because the text and the values appear together.', code: 'vessel = "Aurora"\ncrew = 4\nprint(f"{vessel} has {crew} crew members.")\nprint(f"Next year: {crew + 1}")', breakdown: [{ part: 'f prefix', meaning: 'Marks the string as an f-string.' }, { part: '{vessel}', meaning: 'Evaluates the variable and inserts its value.' }, { part: '{crew + 1}', meaning: 'Evaluates an expression and inserts its result.' }], whatPythonDoes: 'Python evaluates each expression inside braces and builds one resulting string before print() displays it.', tryIt: 'Create an f-string that reports a vessel name and its remaining capacity.' },
  ];

  const keyTerms = [
    { term: 'String', meaning: 'An immutable, ordered sequence of Unicode characters used to represent text.' },
    { term: 'String literal', meaning: 'Text written directly in Python source code between matching quotation marks.' },
    { term: 'Character', meaning: 'One text unit in a string, such as a letter, digit, punctuation mark or space.' },
    { term: 'Length', meaning: 'The number of characters in a string, returned by len().' },
    { term: 'Index', meaning: 'A position used to select one character; Python string indexes start at zero.' },
    { term: 'Negative index', meaning: 'An index that counts from the end; -1 selects the final character.' },
    { term: 'Slice', meaning: 'A range selection written with start and stop positions; the stop is excluded.' },
    { term: 'Immutable', meaning: 'Not changeable in place after creation; string operations return new strings.' },
    { term: 'Concatenation', meaning: 'Joining strings together with the + operator.' },
    { term: 'Escape sequence', meaning: 'A backslash sequence such as \\n that represents a special character.' },
    { term: 'String method', meaning: 'An operation called on a string with dot notation, such as upper() or strip().' },
    { term: 'strip()', meaning: 'Returns a string with leading and trailing whitespace removed.' },
    { term: 'split()', meaning: 'Splits a string into a list of substrings.' },
    { term: 'join()', meaning: 'Combines an iterable of strings using the calling string as a separator.' },
    { term: 'f-string', meaning: 'A formatted string literal that evaluates expressions inside curly braces.' },
    { term: 'Unicode', meaning: 'A standard for representing characters from writing systems and symbol sets around the world.' },
  ];

  const playgrounds = [
    { title: 'Index and slice workbench', goal: 'Explore positive indexes, negative indexes and slice boundaries.', code: 'word = "HARBOR"\nprint(word[0])\nprint(word[-1])\nprint(word[1:4])\nprint(word[:3])\nprint(word[3:])', predict: 'Predict each character or substring before running the code.', change: 'Change the word and adjust the indexes. Try a shorter word too.', notice: 'Indexes select one position; slices select a range whose stop position is excluded.' },
    { title: 'String transformation workbench', goal: 'Compare common string methods and see that they return new strings.', code: 'raw = "  Python Practice  "\nprint(raw.strip())\nprint(raw.upper())\nprint(raw.lower())\nprint(raw.replace("Practice", "Harbor"))', predict: 'Predict which spaces remain and how the letter case changes.', change: 'Change the original text and replace a different word.', notice: 'The methods return transformed strings. The original raw value is still available.' },
    { title: 'Split and join workbench', goal: 'Turn a sentence into pieces and combine them with a separator.', code: 'route = "north east west"\nparts = route.split()\nprint(parts)\nprint(" | ".join(parts))', predict: 'Predict the list and the joined string.', change: 'Try a comma-separated string and use split(",").', notice: 'split() returns a list; join() combines strings from an iterable.' },
    { title: 'F-string report workbench', goal: 'Build a readable report from variables and expressions.', code: 'vessel = "Aurora"\ncrew = 4\ncapacity = 8\nprint(f"{vessel}: {crew}/{capacity} crew")\nprint(f"Available places: {capacity - crew}")', predict: 'Predict both complete output lines.', change: 'Change crew and capacity, then check how the inserted expression changes.', notice: 'Expressions inside f-string braces are evaluated before the final string is displayed.' },
  ];

  const lessonCheckpoint = {
    title: 'Before you leave Lesson 5',
    checks: [
      'I can create strings using matching single or double quotes.',
      'I can explain that spaces count as characters.',
      'I can use len() to count the characters in a string.',
      'I understand that string indexes start at zero.',
      'I can use negative indexes to count from the end.',
      'I can slice a string and explain why the stop index is excluded.',
      'I understand that strings are immutable.',
      'I can use common string methods such as upper(), lower(), strip() and replace().',
      'I can split a string into a list and join strings with a separator.',
      'I can use escape sequences and f-strings to create formatted text.',
    ],
  };

  const code = 'vessel = "Aurora"\nport = "Kochi"\ncrew = 4\nstatus = "ready"\nprint(vessel[0])\nprint(vessel[-1])\nprint(vessel[1:4])\nprint(f"{vessel} is {status} at {port} with {crew} crew.")';
  const lineByLine = [
    { line: 1, code: 'vessel = "Aurora"', explanation: 'Python creates the string Aurora and assigns it to vessel. The quotation marks delimit the string; they are not part of its value.' },
    { line: 2, code: 'port = "Kochi"', explanation: 'Python creates another string and assigns it to port.' },
    { line: 3, code: 'crew = 4', explanation: 'The integer 4 is assigned to crew. It is a number, not a string.' },
    { line: 4, code: 'status = "ready"', explanation: 'The text ready is assigned to status.' },
    { line: 5, code: 'print(vessel[0])', explanation: 'Index 0 selects the first character of Aurora, which is A, and print() displays it.' },
    { line: 6, code: 'print(vessel[-1])', explanation: 'Negative index -1 selects the final character of Aurora, which is a.' },
    { line: 7, code: 'print(vessel[1:4])', explanation: 'The slice starts at index 1 and stops before index 4. It selects uro.' },
    { line: 8, code: 'print(f"{vessel} is {status} at {port} with {crew} crew.")', explanation: 'Python evaluates the four expressions inside braces, inserts their values into the text, and prints the completed sentence.' },
  ];

  return {
    ...guide,
    opening: 'In this lesson, you will learn how Python stores and works with text. Text is represented by strings. You will create strings, count their characters, select characters with indexes, extract sections with slices, transform text with methods, split and join words, and build formatted messages with f-strings. We will move slowly through each operation and explain what Python does with the original value and the result.',
    question: 'How can Python store, inspect and transform text?',
    why: 'Programs receive names, labels, messages, commands and other text. Strings let Python store that information as ordered sequences of characters, inspect individual positions, extract sections, create transformed text and build readable messages.',
    steps: [
      'Create a string by placing text between matching single or double quotation marks.',
      'Use len() to count characters, remembering that spaces and punctuation count too.',
      'Select one character with an index. The first position is index 0.',
      'Use a negative index when counting backward from the end of the string.',
      'Use slicing to select a range. The start is included and the stop is excluded.',
      'Remember that strings are immutable; create a new string instead of trying to change one character in place.',
      'Use string methods such as upper(), lower(), strip(), replace(), startswith() and find() to work with text.',
      'Use split() to divide text into a list and join() to combine strings with a separator.',
      'Use escape sequences for special characters and f-strings to insert values into messages.',
      'Predict the result, run the code and explain exactly which characters Python selected or transformed.',
    ],
    code,
    whatPythonDoes: 'Python creates the text values, selects individual characters and a slice using indexes, evaluates the expressions inside the f-string and displays the completed report.',
    examples,
    deepDive,
    lineByLine,
    keyTerms,
    playgrounds,
    exercises,
    additionalExercises: exercises,
    quizzes,
    quiz: quizzes[0],
    prediction: { question: 'What does "PYTHON"[1:4] produce?', options: ['PYT', 'YTH', 'YTHO', 'THO'], correct: 1, explanation: 'The slice starts at index 1 and stops before index 4, selecting indexes 1, 2 and 3: YTH.' },
    lessonCheckpoint,
    nextIdea: 'You can now create, inspect, slice and format text. Next, you will learn lists, which let you keep many related values together in one ordered collection.',
  } as TeachingGuide;
};





const completeLessonSixDepth = (guide: TeachingGuide): TeachingGuide => {
  const examples = [
    { title: '01 · Create a list', code: 'tasks = ["inspect", "launch", "report"]\nprint(tasks)\nprint(type(tasks))', explanation: 'A list stores multiple values inside square brackets. Commas separate its elements. The list itself is one collection, so a single variable can refer to all three tasks.', whatPythonDoes: 'Python creates a list containing three strings and displays the list and its type.', output: "['inspect', 'launch', 'report']\n<class 'list'>", tryIt: 'Create a list named ports containing Kochi, Mumbai and Chennai.', outputExplanation: 'The brackets define the list and each quoted item is a separate string element.' },
    { title: '02 · Lists can contain different value types', code: 'record = ["Aurora", 4, True]\nprint(record[0])\nprint(record[1])\nprint(record[2])', explanation: 'A list can contain values of different types. This list contains a string, an integer and a Boolean. In real programs, keep a consistent structure when it makes the data easier to understand.', whatPythonDoes: 'Python stores the three values in order and retrieves each one by its index.', output: 'Aurora\n4\nTrue', tryIt: 'Create a list with a name, a number and a Boolean, then print each item.', outputExplanation: 'The values keep their original types inside the list.' },
    { title: '03 · Read elements with indexes', code: 'colors = ["blue", "green", "orange"]\nprint(colors[0])\nprint(colors[1])\nprint(colors[2])', explanation: 'Lists use zero-based indexing, just like strings. Index 0 selects the first element. The last valid positive index is one less than the list length.', whatPythonDoes: 'Python retrieves blue, green and orange from positions 0, 1 and 2.', output: 'blue\ngreen\norange', tryIt: 'Print the second element of ["SQL", "Python", "Java"].', outputExplanation: 'The second element is at index 1.' },
    { title: '04 · Use negative indexes', code: 'tasks = ["inspect", "launch", "report"]\nprint(tasks[-1])\nprint(tasks[-2])', explanation: 'Negative indexes count backward from the end. -1 selects the last element, -2 the one before it. This is convenient when you need the final item without calculating its positive index.', whatPythonDoes: 'Python counts backward and displays report followed by launch.', output: 'report\nlaunch', tryIt: 'Print the final item in ["red", "green", "blue"] using a negative index.', outputExplanation: 'Index -1 always selects the last element of a non-empty list.' },
    { title: '05 · Find the number of items', code: 'crew = ["Mira", "Dev", "Anika"]\nprint(len(crew))\nprint(len([]))', explanation: 'len() returns how many elements a list contains. It does not count the characters inside each element. An empty list contains zero elements.', whatPythonDoes: 'Python counts three elements in crew and zero elements in the empty list.', output: '3\n0', tryIt: 'Use len() to count the items in a list of four programming languages.', outputExplanation: 'Each top-level item counts once, regardless of how many characters it contains.' },
    { title: '06 · Add one item with append()', code: 'tasks = ["inspect", "launch"]\ntasks.append("report")\nprint(tasks)', explanation: 'append(value) adds one element to the end of an existing list. It changes the list in place; it does not create a separate list. The list grows by one element.', whatPythonDoes: 'Python adds report after launch and displays the updated list.', output: "['inspect', 'launch', 'report']", tryIt: 'Start with numbers = [2, 4]. Append 6 and print the list.', outputExplanation: 'append(6) places the new element at the end.' },
    { title: '07 · Insert and remove elements', code: 'tasks = ["inspect", "report"]\ntasks.insert(1, "repair")\nprint(tasks)\ntasks.remove("inspect")\nprint(tasks)', explanation: 'insert(index, value) places an element at a chosen position and shifts later elements right. remove(value) removes the first matching value. remove() raises ValueError if the value is not present.', whatPythonDoes: 'Python inserts repair at index 1, then removes inspect by value.', output: "['inspect', 'repair', 'report']\n['repair', 'report']", tryIt: 'Insert 15 between 10 and 20, then remove 10.', outputExplanation: 'insert() uses a position; remove() searches for a matching value.' },
    { title: '08 · Change an element and sort values', code: 'scores = [30, 10, 20]\nscores[0] = 40\nscores.sort()\nprint(scores)', explanation: 'Lists are mutable, so an element can be replaced using its index. sort() rearranges a list in place. By default, numbers are sorted from smallest to largest.', whatPythonDoes: 'Python replaces 30 with 40, then sorts the values into ascending order.', output: '[10, 20, 40]', tryIt: 'Change the first item of [3, 1, 2] to 5, sort it and print the result.', outputExplanation: 'The updated values are 5, 1 and 2; ascending sorting produces 1, 2 and 5.' },
  ];
  const exercises = [
    ['01 · Create a task list','Create tasks = ["inspect", "launch", "report"] and print the list.',"['inspect', 'launch', 'report']",'Use square brackets and commas.'],
    ['02 · Create an empty list','Create an empty list named queue and print it.','[]','An empty list is written [].'],
    ['03 · Read the first item','For ports = ["Kochi", "Mumbai", "Chennai"], print the first item.','Kochi','The first index is 0.'],
    ['04 · Read the second item','For languages = ["SQL", "Python", "Java"], print the second item.','Python','The second index is 1.'],
    ['05 · Read the final item','For colors = ["red", "green", "blue"], print the final item using a negative index.','blue','Use index -1.'],
    ['06 · Count list elements','Print the number of elements in ["Mira", "Dev", "Anika", "Ravi"].','4','Pass the list to len().'],
    ['07 · Append a task','Start with tasks = ["inspect"]. Append "launch" and print the list.',"['inspect', 'launch']",'Call tasks.append("launch").'],
    ['08 · Append a number','Start with values = [2, 4]. Append 6 and print the list.','[2, 4, 6]','append() adds one item at the end.'],
    ['09 · Insert an item','Start with ports = ["Kochi", "Chennai"]. Insert "Mumbai" at index 1 and print.',"['Kochi', 'Mumbai', 'Chennai']",'Use insert(1, value).'],
    ['10 · Remove by value','Start with tasks = ["inspect", "repair", "launch"]. Remove "repair" and print.',"['inspect', 'launch']",'Use remove("repair").'],
    ['11 · Remove the last item','Start with queue = ["A", "B", "C"]. Use pop() and print the remaining list.',"['A', 'B']",'pop() without an index removes and returns the last item.'],
    ['12 · Replace an element','Set scores = [10, 20, 30]. Change the second element to 25 and print.','[10, 25, 30]','Assign to index 1.'],
    ['13 · Check membership','Print whether "Python" is in ["SQL", "Python", "Java"].','True','Use the in operator.'],
    ['14 · Check absence','Print whether "Ruby" is not in ["SQL", "Python", "Java"].','True','Use not in.'],
    ['15 · Slice a list','For values = [10, 20, 30, 40, 50], print the middle three values using a slice.','[20, 30, 40]','The start is included and stop is excluded: [1:4].'],
    ['16 · Sort numbers','Create numbers = [5, 2, 4, 1, 3], sort it in place and print it.','[1, 2, 3, 4, 5]','Call numbers.sort().'],
    ['17 · Reverse a list','Start with directions = ["north", "east", "west"]. Reverse it in place and print the list.',"['west', 'east', 'north']",'Use reverse().'],
    ['18 · Join two lists','Create a = [1, 2] and b = [3, 4]. Print a + b.','[1, 2, 3, 4]','The + operator concatenates lists.'],
    ['19 · Repeat a list','Print ["go"] * 3.',"['go', 'go', 'go']",'Multiplying a list by an integer repeats its elements.'],
    ['20 · Build a changing task queue','Create an empty tasks list. Append "inspect", "repair", and "launch"; remove "repair"; print the final list.',"['inspect', 'launch']",'Use append() three times, then remove("repair").'],
  ].map(([title,prompt,expected,hint]) => ({ title, prompt, expected, hint, starterCode: '# Write your solution below\n', points: 5, correctExplanation: 'Correct. Your code performs the requested list operation and produces the expected result.', incorrectExplanation: `Review the requested operation and check your indexes, values, and method names. Hint: ${hint}` }));
  const quizzes = [
    { question: 'Which brackets create a list?', options: ['()', '{}', '[]', '<>'], correct: 2, explanation: 'Square brackets create a list literal.' },
    { question: 'What is the index of the first list element?', options: ['0', '1', '-1', 'It has no index'], correct: 0, explanation: 'Python list indexing starts at zero.' },
    { question: 'What does items[-1] select?', options: ['The first item', 'The final item', 'The second item', 'The entire list'], correct: 1, explanation: 'Negative index -1 selects the final element.' },
    { question: 'What does append(value) do?', options: ['Adds one value to the end', 'Sorts the list', 'Removes the first value', 'Counts the values'], correct: 0, explanation: 'append() adds one element at the end of the list.' },
    { question: 'What does len([4, 8, 12]) return?', options: ['12', '6', '3', '4'], correct: 2, explanation: 'The list contains three elements.' },
    { question: 'Which operation removes an item by its value?', options: ['append()', 'remove()', 'insert()', 'sort()'], correct: 1, explanation: 'remove(value) removes the first matching value.' },
    { question: 'What does pop() without an argument remove?', options: ['The first item', 'The middle item', 'The last item', 'Every item'], correct: 2, explanation: 'pop() removes and returns the final element by default.' },
    { question: 'Are lists mutable?', options: ['Yes, their contents can change', 'No, they are immutable', 'Only when empty', 'Only when they contain numbers'], correct: 0, explanation: 'Lists are mutable, so elements can be added, removed or replaced.' },
    { question: 'What does "Python" in ["SQL", "Python"] evaluate to?', options: ['False', 'True', '2', 'An error'], correct: 1, explanation: 'in checks whether a value is present in the list.' },
    { question: 'What is the result of [1, 2] + [3]?', options: ['[1, 2, 3]', '[4, 2]', '[[1, 2], [3]]', 'An error'], correct: 0, explanation: 'The + operator concatenates the two lists into one list.' },
  ];
  const keyTerms = [
    {term:'List',meaning:'An ordered, mutable collection written with square brackets.'},
    {term:'Element',meaning:'One value stored inside a list.'},
    {term:'Index',meaning:'The zero-based position used to retrieve or update an element.'},
    {term:'Negative index',meaning:'An index that counts backward from the end; -1 is the final element.'},
    {term:'Mutable',meaning:'Able to change after creation.'},
    {term:'append()',meaning:'Adds one element to the end of a list.'},
    {term:'insert()',meaning:'Adds an element at a specified position.'},
    {term:'remove()',meaning:'Removes the first matching value.'},
    {term:'pop()',meaning:'Removes and returns an element, last by default.'},
    {term:'sort()',meaning:'Sorts the existing list in place.'},
    {term:'reverse()',meaning:'Reverses the existing list in place.'},
    {term:'Slice',meaning:'A selected range using start:stop, where stop is excluded.'},
    {term:'Membership',meaning:'A test using in or not in to check whether a value is present.'},
    {term:'Alias',meaning:'A second variable name referring to the same list object.'},
    {term:'Copy',meaning:'A separate list object containing the same element references.'},
    {term:'Nested list',meaning:'A list that contains one or more lists as elements.'},
  ];
  const deepDive = [
    ...examples.map((example, index) => ({ title: `${index + 1} · ${example.title.replace(/^\d+ · /, '')}`, body: example.explanation, code: example.code, breakdown: [{ part: 'What to notice', meaning: example.explanation }, { part: 'What Python does', meaning: example.whatPythonDoes }], whatPythonDoes: example.whatPythonDoes, tryIt: example.tryIt })),
    { title: '9 · Lists are mutable; assignment creates aliases', body: 'A list can be changed after it is created. Assigning another variable to an existing list does not make a copy: both names refer to the same object. Appending through either name changes the one shared list. This is called aliasing.', code: 'tasks = ["inspect", "launch"]\nalias = tasks\nalias.append("report")\nprint(tasks)\nprint(alias)', breakdown: [{ part: 'alias = tasks', meaning: 'Both names refer to the same list object.' }, { part: 'append()', meaning: 'Changes the shared list.' }, { part: 'same object', meaning: 'Both names show the updated contents.' }], whatPythonDoes: 'Python creates one list and two references to it. Appending through alias changes the list seen through tasks as well.', tryIt: 'Create a list and an alias, then append an item through the alias and print both names.' },
    { title: '10 · Copy a list and understand nested lists', body: 'Use copy() or a full slice to create a shallow copy of a list. The outer list is separate, so adding or removing top-level elements in one does not change the other. However, if a list contains mutable objects such as other lists, a shallow copy still shares those inner objects. Deep copying is a separate topic for nested structures.', code: 'original = [[1, 2], [3, 4]]\nshallow = original.copy()\nshallow.append([5, 6])\nprint(original)\nprint(shallow)', breakdown: [{ part: 'copy()', meaning: 'Creates a new outer list.' }, { part: 'nested list', meaning: 'An element can itself be another list.' }, { part: 'shallow copy', meaning: 'Inner mutable elements are still shared.' }], whatPythonDoes: 'Python creates a separate outer list. Appending a new inner list to shallow does not add it to original.', tryIt: 'Make a shallow copy of a list of strings, append to the copy, and compare the two lists.' },
  ];
  const playgrounds = [
    {title:'List builder',goal:'Create a list and inspect its values.',code:'tasks = ["inspect", "launch"]\nprint(tasks)\nprint(tasks[0])\nprint(len(tasks))',predict:'Predict the complete list, first element and length.',change:'Add a task and check how the length changes.',notice:'A list stores multiple ordered elements under one name.'},
    {title:'List mutation workbench',goal:'Watch a list change as elements are added, inserted and removed.',code:'tasks = ["inspect", "launch"]\ntasks.append("report")\ntasks.insert(1, "repair")\ntasks.remove("launch")\nprint(tasks)',predict:'Predict the final order after each operation.',change:'Change the inserted index and removed value.',notice:'append(), insert() and remove() modify the existing list.'},
    {title:'Index and slice explorer',goal:'Retrieve individual elements and ranges.',code:'ports = ["Kochi", "Mumbai", "Chennai", "Goa"]\nprint(ports[0])\nprint(ports[-1])\nprint(ports[1:3])',predict:'Predict each selected value.',change:'Try other positive and negative indexes and slice boundaries.',notice:'Indexes select one element; slices select a range with an excluded stop.'},
    {title:'Alias versus copy',goal:'Compare two names for one list with a separate shallow copy.',code:'original = ["A", "B"]\nalias = original\ncopy = original.copy()\nalias.append("C")\nprint(original)\nprint(alias)\nprint(copy)',predict:'Which variables show the new C element?',change:'Append through copy and compare again.',notice:'Assignment creates an alias; copy() creates a separate outer list.'},
  ];
  const lessonCheckpoint = {title:'Before you leave Lesson 6',checks:['I can create empty and populated lists using square brackets.','I can explain what an element is and that list order matters.','I can retrieve elements using positive and negative indexes.','I can use len() and membership checks with in and not in.','I can add elements using append() and insert().','I can remove elements using remove(), pop() and clear().','I can update an element and select a range using slicing.','I understand the difference between sort(), reverse() and sorted().','I can combine and repeat lists.','I can explain the difference between an alias and a shallow copy.']};
  const code = 'tasks = ["inspect", "launch"]\ntasks.append("report")\ntasks.insert(1, "repair")\nprint(tasks)\nprint(tasks[0])\nprint(tasks[-1])\nprint(len(tasks))\ntasks.remove("launch")\nprint(tasks)';
  const lineByLine = [
    {line:1,code:'tasks = ["inspect", "launch"]',explanation:'Python creates a list with two string elements and assigns the list to tasks.'},
    {line:2,code:'tasks.append("report")',explanation:'append() adds report to the end of the same list.'},
    {line:3,code:'tasks.insert(1, "repair")',explanation:'insert() places repair at index 1 and shifts the later elements to the right.'},
    {line:4,code:'print(tasks)',explanation:'The updated list is displayed in its current order.'},
    {line:5,code:'print(tasks[0])',explanation:'Index 0 selects the first element, inspect.'},
    {line:6,code:'print(tasks[-1])',explanation:'Index -1 selects the final element, report.'},
    {line:7,code:'print(len(tasks))',explanation:'len() counts the four elements currently in the list.'},
    {line:8,code:'tasks.remove("launch")',explanation:'remove() finds and removes the first element equal to launch.'},
    {line:9,code:'print(tasks)',explanation:'The final list is displayed after launch has been removed.'},
  ];
  return {...guide, opening:'In this lesson, you will learn how to keep many related values together in one Python list. You will create lists, read elements, count them, add and remove values, update positions, select slices, sort and reverse collections, combine lists, and understand why aliases and copies behave differently. Each step builds on the previous one.', question:'How can Python keep a changing group of related values together?', why:'Programs often need to manage a collection whose size or contents can change: tasks waiting to be completed, names in a crew, scores, ports, or dataset values. A list stores those related values in one ordered collection and provides operations to inspect and update them.', steps:['Create a list using square brackets and comma-separated elements.','Use positive indexes starting at 0 and negative indexes counting backward from -1.','Use len() to count elements and in or not in to test membership.','Add elements with append() or insert().','Remove elements with remove(), pop() or clear().','Update an element by assigning to its index and select ranges with slicing.','Use sort() and reverse() to change a list in place; use sorted() when you need a new sorted list.','Combine lists with + and repeat a list with *.','Understand that assigning one list to another name creates an alias, not a copy.','Use copy() for a shallow copy and be aware that nested mutable values can still be shared.'], code, whatPythonDoes:'Python creates a list, adds and inserts elements, retrieves elements by index, counts the collection, removes a matching value and displays the resulting list.', examples, deepDive, lineByLine, keyTerms, playgrounds, exercises, additionalExercises:exercises, quizzes, quiz:quizzes[0], prediction:{question:'What does tasks[-1] select?',options:['The first element','The final element','The second element','The entire list'],correct:1,explanation:'Negative index -1 selects the final element in a non-empty list.'}, lessonCheckpoint, nextIdea:'You can now manage changing collections with lists. Next, you will learn tuples and sets, and how their collection behaviours differ from lists.'} as TeachingGuide;
};


/** Dedicated, topic-specific depth for Lesson 7: tuples. */
const completeLessonSevenDepth = (guide: TeachingGuide): TeachingGuide => {
  const examples = [
    {title:'01 · Create a tuple',code:'point = (18, 42)\nprint(point)\nprint(type(point).__name__)',explanation:'A tuple is an ordered collection. Parentheses are commonly used to make the tuple easy to recognise, and commas separate its elements.',whatPythonDoes:'Python creates one tuple containing the integers 18 and 42, then displays the tuple and the type name.',output:'(18, 42)\ntuple',tryIt:'Create a tuple named ports containing the strings "Kochi", "Mumbai", and "Chennai".',outputExplanation:'The values remain in the order in which they were written.'},
    {title:'02 · A tuple can contain different value types',code:'vessel = ("Aurora", 4, True)\nprint(vessel[0])\nprint(vessel[1])\nprint(vessel[2])',explanation:'A tuple can hold values of different types. Here the first element is text, the second is an integer, and the third is a Boolean. The positions give each value a stable role in this small record.',whatPythonDoes:'Python stores the three values in order and retrieves them with indexes 0, 1, and 2.',output:'Aurora\n4\nTrue',tryIt:'Create a tuple with a city name, a temperature, and a Boolean indicating whether it is raining. Print each position.',outputExplanation:'The values retain their original types; a tuple does not convert them all to text.'},
    {title:'03 · Read tuple elements with indexes',code:'colors = ("blue", "green", "orange")\nprint(colors[0])\nprint(colors[1])\nprint(colors[2])',explanation:'Tuple indexing starts at zero. Index 0 selects the first element, index 1 selects the second, and index 2 selects the third. The final valid positive index is one less than len(colors).',whatPythonDoes:'Python retrieves the three strings by their positions.',output:'blue\ngreen\norange',tryIt:'For languages = ("SQL", "Python", "Java"), print the second element.',outputExplanation:'The second element is at index 1, not index 2.'},
    {title:'04 · Use negative indexes',code:'directions = ("north", "east", "south", "west")\nprint(directions[-1])\nprint(directions[-2])',explanation:'Negative indexes count from the end. -1 selects the final element, -2 selects the one before it. This works with tuples just as it does with lists and strings.',whatPythonDoes:'Python counts backward from the final position and displays west followed by south.',output:'west\nsouth',tryIt:'Print the final item in ("red", "green", "blue") using a negative index.',outputExplanation:'Index -1 selects the last element of any non-empty tuple.'},
    {title:'05 · Understand tuple packing',code:'coordinates = 18, 42\nprint(coordinates)\nprint(type(coordinates).__name__)',explanation:'Packing means placing multiple values into one tuple. The commas do the essential work: parentheses are optional in many tuple assignments. This is why coordinates = 18, 42 creates a tuple.',whatPythonDoes:'Python evaluates the comma-separated values and packs them into one tuple assigned to coordinates.',output:'(18, 42)\ntuple',tryIt:'Create a tuple named dimensions by assigning 120, 80, 30 without parentheses.',outputExplanation:'The commas make the values a tuple even without surrounding parentheses.'},
    {title:'06 · Unpack a tuple into names',code:'point = (18, 42)\nx, y = point\nprint(x)\nprint(y)',explanation:'Unpacking assigns each tuple element to a corresponding variable. The first value goes to x and the second goes to y. The number of names on the left must match the number of values being unpacked.',whatPythonDoes:'Python reads the tuple from left to right and binds 18 to x and 42 to y.',output:'18\n42',tryIt:'Unpack ("Aurora", 4, True) into name, berth, and active.',outputExplanation:'Unpacking follows position: first to first, second to second, third to third.'},
    {title:'07 · Create a one-element tuple',code:'single = ("North",)\nnot_a_tuple = ("North")\nprint(type(single).__name__)\nprint(type(not_a_tuple).__name__)',explanation:'A one-element tuple needs a comma after its only value. Parentheses by themselves can group an expression, so ("North") is just a string in parentheses. The comma makes the tuple.',whatPythonDoes:'Python creates a tuple for single and a string for not_a_tuple, then prints their type names.',output:'tuple\nstr',tryIt:'Create a one-item tuple containing the integer 7. Include the required comma.',outputExplanation:'The correct one-item form is (7,). The comma is the important part.'},
    {title:'08 · Tuples are immutable',code:'status = ("Aurora", "ready")\nprint(status)\n# status[1] = "moving"  # This would raise TypeError\nstatus = ("Aurora", "moving")\nprint(status)',explanation:'Tuple immutability means you cannot replace or remove an element by assigning to an index. You can create a different tuple and rebind a variable to it. That does not mutate the original tuple; it makes the name refer to a new tuple.',whatPythonDoes:'Python displays the original tuple, skips the commented-out invalid assignment, creates a new tuple, and rebinds status to it.',output:"('Aurora', 'ready')\n('Aurora', 'moving')",tryIt:'Create a tuple of two values. Show that assigning a new tuple to the same variable is allowed, while explaining why item assignment is not.',outputExplanation:'The variable name can be rebound. The tuple object itself does not allow its element positions to be reassigned.'},
  ];
  const exerciseRows = [
    ['01 · Create a coordinate tuple','Create point = (18, 42) and print it.','(18, 42)','Use parentheses and a comma between the two values.'],
    ['02 · Create a tuple without parentheses','Assign the values 10, 20, and 30 to a variable named dimensions without using parentheses.','(10, 20, 30)','Commas pack the values into a tuple.'],
    ['03 · Read the first element','For ports = ("Kochi", "Mumbai", "Chennai"), print the first element.','Kochi','The first index is 0.'],
    ['04 · Read the third element','For colors = ("red", "green", "blue"), print the third element.','blue','The third element is at index 2.'],
    ['05 · Read the final element','For languages = ("Python", "Java", "SQL"), print the final element using a negative index.','SQL','Use index -1.'],
    ['06 · Count tuple elements','Print the number of values in ("Mira", "Dev", "Anika", "Ravi").','4','Pass the tuple to len().'],
    ['07 · Unpack two values','Unpack point = (18, 42) into x and y, then print both names on separate lines.','18\n42','Use x, y = point.'],
    ['08 · Unpack three values','Unpack ("Aurora", 4, True) into name, berth, and active. Print each value.','Aurora\n4\nTrue','Use three names in the same order as the three elements.'],
    ['09 · Make a singleton tuple','Create a one-element tuple containing "North" and print its type name.','tuple','Do not forget the comma: ("North",).'],
    ['10 · Distinguish parentheses from tuple syntax','Print the type name of ("North") and then of ("North",).','str\ntuple','The comma makes the one-item tuple.'],
    ['11 · Check membership','Print whether "Python" is in ("SQL", "Python", "Java").','True','Use the in operator.'],
    ['12 · Check absence','Print whether "Ruby" is not in ("SQL", "Python", "Java").','True','Use not in.'],
    ['13 · Slice a tuple','For values = (10, 20, 30, 40, 50), print the middle three values using a slice.','(20, 30, 40)','Use values[1:4]; the stop index is excluded.'],
    ['14 · Count a repeated value','For readings = (5, 7, 5, 9, 5), print how many times 5 occurs.','3','Use readings.count(5).'],
    ['15 · Find a value position','For ports = ("Kochi", "Mumbai", "Chennai"), print the index of "Mumbai".','1','Use ports.index("Mumbai").'],
    ['16 · Rebind a tuple variable','Start with point = (2, 3). Reassign point to (5, 8), then print it.','(5, 8)','Create a new tuple and assign it to the same name.'],
    ['17 · Combine tuples','Create north = ("Kochi", "Mangalore") and south = ("Chennai", "Kochi"). Print north + south.','(\'Kochi\', \'Mangalore\', \'Chennai\', \'Kochi\')','The + operator concatenates tuples.'],
    ['18 · Repeat a tuple','Print ("check",) * 3.','(\'check\', \'check\', \'check\')','Multiplication by an integer repeats the tuple elements.'],
    ['19 · Build a fixed vessel record','Create a tuple with a vessel name, berth number, and active Boolean. Unpack it and print the three names.','Aurora\n4\nTrue','Keep the tuple order and unpack into three matching variables.'],
    ['20 · Final tuple record challenge','Create a tuple for a sensor with name "Temp-A", reading 27.5, and unit "C". Unpack it, print a formatted report, and explain why the record is a good tuple candidate.','Temp-A: 27.5 C','Use a three-value tuple and unpack it into descriptive names before formatting the report.'],
  ];
  const exercises = exerciseRows.map(([title,prompt,expected,hint]) => ({title,prompt,expected,hint,starterCode:'# Write your solution below\n',points:5,correctExplanation:'Correct. Your code demonstrates the requested tuple operation and preserves the intended order of the values.',incorrectExplanation:`Review the tuple syntax, indexes, or unpacking order. Hint: ${hint}`}));
  const quizzes = [
    {question:'Which syntax creates a tuple containing 10 and 20?',options:['[10, 20]','(10, 20)','{10, 20}','10 | 20'],correct:1,explanation:'Parentheses with comma-separated values are the common tuple literal form.'},
    {question:'What is the index of the first tuple element?',options:['0','1','-1','There is no index'],correct:0,explanation:'Tuple indexing is zero-based, so the first element is at index 0.'},
    {question:'What does ports[-1] select?',options:['The first element','The final element','The second element','The entire tuple'],correct:1,explanation:'Negative index -1 selects the final element.'},
    {question:'What is tuple packing?',options:['Combining multiple values into one tuple','Changing a tuple element','Sorting tuple values','Removing duplicate values'],correct:0,explanation:'Packing groups comma-separated values into one tuple object.'},
    {question:'What does x, y = (18, 42) do?',options:['Assigns 42 to x and 18 to y','Assigns 18 to x and 42 to y','Assigns the whole tuple to both names','Creates two lists'],correct:1,explanation:'Unpacking assigns values positionally from left to right.'},
    {question:'Why is ("North",) a tuple?',options:['The comma makes it a tuple','The word is capitalised','The parentheses alone always create tuples','Strings automatically become tuples'],correct:0,explanation:'A singleton tuple requires a trailing comma.'},
    {question:'What does tuple immutability prevent?',options:['Reading an element','Checking membership','Reassigning an element position','Unpacking values'],correct:2,explanation:'Tuple elements cannot be replaced by assigning to an index.'},
    {question:'Which statement about a tuple variable is correct?',options:['A variable can never refer to a different tuple','A variable can be rebound to a newly created tuple','Tuples automatically sort themselves','Tuples cannot contain strings'],correct:1,explanation:'The tuple object is immutable, but a variable name can be rebound to another object.'},
    {question:'What does (1, 2) + (3,) produce?',options:['(1, 2, 3)','(4, 2)','((1, 2), (3,))','An error'],correct:0,explanation:'The + operator concatenates tuples into a new tuple.'},
    {question:'When is a tuple a sensible choice?',options:['When the collection needs frequent append and remove operations','When values form a fixed ordered record','When values must be automatically sorted','When every value must be unique'],correct:1,explanation:'Tuples communicate fixed, ordered records. Lists are generally more suitable when the collection itself needs frequent changes.'},
  ];
  const keyTerms = [
    {term:'Tuple',meaning:'An ordered collection commonly written with comma-separated values inside parentheses.'},
    {term:'Element',meaning:'One value stored at a position in a tuple.'},
    {term:'Index',meaning:'A zero-based position used to retrieve an element.'},
    {term:'Negative index',meaning:'An index that counts backward from the end; -1 selects the final element.'},
    {term:'Immutable',meaning:'Not changeable in place; tuple element references cannot be reassigned by index.'},
    {term:'Packing',meaning:'Grouping multiple comma-separated values into one tuple.'},
    {term:'Unpacking',meaning:'Assigning tuple elements to individual names by position.'},
    {term:'Singleton tuple',meaning:'A tuple containing one element; its syntax needs a trailing comma.'},
    {term:'Trailing comma',meaning:'The comma after the only element that identifies a one-element tuple.'},
    {term:'len()',meaning:'Returns the number of elements in a tuple.'},
    {term:'Membership',meaning:'A check using in or not in to determine whether a value is present.'},
    {term:'Slice',meaning:'A selected range of tuple elements using start:stop, with stop excluded.'},
    {term:'count()',meaning:'Returns how many times a value occurs in a tuple.'},
    {term:'index()',meaning:'Returns the position of the first matching value.'},
    {term:'Concatenation',meaning:'Joining tuples with + to create a new tuple.'},
    {term:'Record',meaning:'A group of related values whose positions have agreed meanings.'},
  ];
  const deepDive = examples.map((e,i)=>({title:`${i+1} · ${e.title.replace(/^\d+ · /,'')}`,body:e.explanation,code:e.code,breakdown:[{part:'What to notice',meaning:e.explanation},{part:'What Python does',meaning:e.whatPythonDoes}],whatPythonDoes:e.whatPythonDoes,tryIt:e.tryIt}));
  deepDive.push(
    {title:'9 · A tuple can contain a mutable object',body:'Tuple immutability protects the tuple’s element references, not every object reachable through those references. A tuple can contain a list. You cannot replace the list reference at a tuple index, but you can still mutate the list object itself. This distinction is important: the tuple structure remains fixed while an inner mutable object can change.',code:'record = ("Aurora", ["inspect", "launch"])\nrecord[1].append("report")\nprint(record)',breakdown:[{part:'record[1]',meaning:'Retrieves the list stored in the second tuple position.'},{part:'append()',meaning:'Mutates that inner list object.'},{part:'tuple reference',meaning:'The tuple still refers to the same inner list.'}],whatPythonDoes:'Python retrieves the list from the tuple and appends report to that list. The tuple’s positions are not reassigned.',tryIt:'Create a tuple containing a name and a list of tasks. Append a task through the list and explain why this does not reassign a tuple position.'},
    {title:'10 · Choose between a tuple and a list',body:'Choose a tuple when the values form a fixed record with stable positions, such as a coordinate or a sensor reading with a unit. Choose a list when you need to add, remove, or replace collection elements as the program runs. The decision is about the intended behaviour of the collection, not about one type being universally better.',code:'coordinate = (18, 42)\ntasks = ["inspect", "launch"]\ntasks.append("report")\nprint(coordinate)\nprint(tasks)',breakdown:[{part:'coordinate',meaning:'A fixed pair whose positions represent x and y.'},{part:'tasks',meaning:'A changing collection that can grow as work is added.'},{part:'append()',meaning:'A list operation that changes the collection.'}],whatPythonDoes:'Python keeps the coordinate tuple unchanged and appends a new item to the mutable tasks list.',tryIt:'Write one example where a tuple is appropriate and one where a list is appropriate. Explain the requirement that led to each choice.'}
  );
  const playgrounds = [
    {title:'Tuple builder',goal:'Create tuples with different values and inspect their type and length.',code:'vessel = ("Aurora", 4, True)\nprint(vessel)\nprint(type(vessel).__name__)\nprint(len(vessel))',predict:'Predict the tuple display, type name, and number of elements.',change:'Change one value and add a fourth field.',notice:'A tuple groups ordered values into one collection.'},
    {title:'Index and slice explorer',goal:'Retrieve tuple elements by positive and negative indexes and select a slice.',code:'ports = ("Kochi", "Mumbai", "Chennai", "Goa")\nprint(ports[0])\nprint(ports[-1])\nprint(ports[1:3])',predict:'Predict each selected value before running.',change:'Try a different negative index and slice boundary.',notice:'Tuple indexes and slices follow the same position rules as lists and strings.'},
    {title:'Packing and unpacking lab',goal:'Pack several values into a tuple and unpack them into descriptive names.',code:'sensor = ("Temp-A", 27.5, "C")\nname, reading, unit = sensor\nprint(f"{name}: {reading} {unit}")',predict:'Predict the value assigned to each name.',change:'Add a fourth tuple field and update the unpacking names to match.',notice:'The number and order of unpacking targets must match the values.'},
    {title:'Tuple or list decision',goal:'Compare a fixed coordinate with a collection of tasks that changes.',code:'coordinate = (18, 42)\ntasks = ["inspect", "launch"]\ntasks.append("report")\nprint(coordinate)\nprint(tasks)',predict:'Which collection changes after append()?',change:'Try adding an item to the tuple and explain the error; then add another item to the list.',notice:'Tuples represent fixed ordered records; lists represent changing collections.'},
  ];
  const code = 'vessel = ("Aurora", 4, True)\nname, berth, active = vessel\nprint(name)\nprint(berth)\nprint(active)\nprint(("North",))';
  const lineByLine = [
    {line:1,code:'vessel = ("Aurora", 4, True)',explanation:'Python creates a tuple containing a string, an integer, and a Boolean, then binds the name vessel to it.'},
    {line:2,code:'name, berth, active = vessel',explanation:'Python unpacks the tuple in order: Aurora is assigned to name, 4 to berth, and True to active.'},
    {line:3,code:'print(name)',explanation:'The first unpacked value is displayed.'},
    {line:4,code:'print(berth)',explanation:'The second unpacked value is displayed as an integer.'},
    {line:5,code:'print(active)',explanation:'The third unpacked value is displayed as a Boolean.'},
    {line:6,code:'print(("North",))',explanation:'The comma makes the expression a one-element tuple, which print displays.'},
  ];
  const lessonCheckpoint = {title:'Before you leave Lesson 7',checks:['I can create a tuple using comma-separated values.','I can explain tuple order and zero-based indexing.','I can retrieve values using positive and negative indexes.','I can use len(), in, not in, count(), and index().','I can explain tuple packing and unpacking.','I can create a singleton tuple using a trailing comma.','I can explain why tuple elements cannot be reassigned.','I understand that a tuple can contain a mutable object.','I can distinguish rebinding a variable from mutating a tuple.','I can choose a tuple or list based on whether the collection should change.']};
  return {...guide,opening:'In this lesson, you will learn how tuples group related values into a fixed, ordered record. You will create tuples, inspect elements, use indexes and slices, pack and unpack values, create one-element tuples, and understand immutability. You will also compare tuples with lists so you can choose the right collection for a real task.',question:'When should related values be kept in a tuple?',why:'A tuple groups values into a fixed, ordered record. It is useful when the positions have a stable meaning and the collection should not be structurally changed after creation, such as a coordinate, RGB colour, or database row.',steps:['Create a tuple with comma-separated values, usually inside parentheses.','Read values using zero-based positive indexes and negative indexes.','Use len() and in to inspect the tuple without changing it.','Unpack a tuple into the same number of names as values.','Recognise packing: commas create the tuple, even when parentheses are omitted.','Use a trailing comma for a one-item tuple.','Understand immutability: tuple item positions cannot be reassigned, appended to, or removed.','Remember that a tuple can contain a mutable object such as a list; the tuple still cannot replace its references.','Use count() and index() to inspect repeated values and locate a value.','Choose a tuple for fixed records and a list when the collection itself needs to change.'],code,whatPythonDoes:'Python creates a tuple record, unpacks its values into descriptive names, displays each value, and then creates and displays a one-element tuple.',examples,deepDive,lineByLine,keyTerms,playgrounds,exercises,additionalExercises:exercises,quizzes,quiz:quizzes[0],prediction:{question:'What does name, berth, active = ("Aurora", 4, True) do?',options:['Assigns each tuple value to the matching name in order','Stores the entire tuple in name only','Sorts the tuple','Changes the tuple into a list'],correct:0,explanation:'Unpacking assigns each element to the corresponding target from left to right.'},lessonCheckpoint,nextIdea:'You can now use tuples for fixed ordered records. Next, you will learn sets, which represent unique values and make membership and set operations easier.'} as TeachingGuide;
};

const completeLessonEightDepth = (guide: TeachingGuide): TeachingGuide => {
  const examples = [
    {title:'01 · Create a set',code:'crew = {"Mira", "Dev", "Asha"}\nprint(crew)\nprint(type(crew).__name__)',explanation:'A set is a collection of distinct elements. Curly braces with comma-separated values create a set when at least one element is present. The order shown when Python displays a set is not a promise of a meaningful position order.',whatPythonDoes:'Python creates a set containing the three distinct strings, then displays the set and its type name.',output:'{... three names ...}\nset',tryIt:'Create a set named ports containing "Kochi", "Mumbai", and "Chennai".',outputExplanation:'The set contains all three unique names. Do not rely on the order in which they appear.'},
    {title:'02 · Duplicate values are stored once',code:'zones = {"north", "south", "north", "east", "south"}\nprint(len(zones))\nprint("north" in zones)',explanation:'A set does not keep duplicate copies of equal elements. Repeating a value in the literal does not increase the number of distinct members. This is useful when multiple sources report the same item.',whatPythonDoes:'Python builds a set with north, south, and east only. len() counts the three distinct members and in checks membership.',output:'3\nTrue',tryIt:'Create a set with the same city name repeated three times and print its length.',outputExplanation:'The length is the number of distinct values, not the number of values typed into the literal.'},
    {title:'03 · Build a set from a list',code:'raw_names = ["Mira", "Dev", "Mira", "Asha", "Dev"]\nunique_names = set(raw_names)\nprint(len(raw_names))\nprint(len(unique_names))',explanation:'The set() constructor can convert an iterable, such as a list, into a set. Repeated values collapse into one member. The original list remains unchanged because set() creates a new collection.',whatPythonDoes:'Python counts five list elements, constructs a set of three distinct names, then prints both lengths.',output:'5\n3',tryIt:'Convert a list of repeated course names into a set and compare the lengths.',outputExplanation:'The list keeps every occurrence; the set keeps only distinct values.'},
    {title:'04 · Check membership',code:'allowed_docks = {"north", "east", "west"}\nprint("east" in allowed_docks)\nprint("south" in allowed_docks)\nprint("south" not in allowed_docks)',explanation:'Use in to ask whether a value is a member of a set. Use not in to ask whether it is absent. These expressions produce Boolean values and are commonly used in validation and filtering.',whatPythonDoes:'Python checks each value against the set and produces True, False, and True respectively.',output:'True\nFalse\nTrue',tryIt:'Check whether "Python" is in a set of programming languages and whether "Ruby" is absent.',outputExplanation:'Membership tests answer a yes-or-no question and return a Boolean.'},
    {title:'05 · Add one member with add()',code:'crew = {"Mira", "Dev"}\ncrew.add("Asha")\ncrew.add("Mira")\nprint(len(crew))\nprint("Asha" in crew)',explanation:'add() inserts one element into a set. Adding a value that is already present does not create a duplicate. add() changes the existing set; it does not return a new set.',whatPythonDoes:'Python adds Asha, then sees that Mira is already a member. The set contains three distinct names.',output:'3\nTrue',tryIt:'Start with an empty set, add two names, then add the first name again and inspect the length.',outputExplanation:'The repeated add does not increase the length.'},
    {title:'06 · Remove members safely',code:'crew = {"Mira", "Dev", "Asha"}\ncrew.remove("Dev")\ncrew.discard("Ravi")\nprint("Dev" in crew)\nprint(len(crew))',explanation:'remove(value) deletes a present member but raises KeyError if the value is missing. discard(value) deletes a present member and does nothing if it is absent. Choose based on whether absence should be treated as an error.',whatPythonDoes:'remove deletes Dev. discard checks for Ravi, finds no matching member, and leaves the set unchanged.',output:'False\n2',tryIt:'Use discard() to remove a name that may or may not be present. Then explain how remove() would behave if it were absent.',outputExplanation:'discard() is useful when absence is an acceptable situation; remove() is stricter.'},
    {title:'07 · Find the union of two sets',code:'morning = {"Mira", "Dev"}\nevening = {"Dev", "Asha"}\nall_crew = morning | evening\nprint(len(all_crew))\nprint("Mira" in all_crew and "Asha" in all_crew)',explanation:'Union combines all distinct members from both sets. The | operator creates a new set containing every member that appears in either input set. Shared values appear only once.',whatPythonDoes:'Python combines Mira, Dev, and Asha into a new set. Dev is not duplicated.',output:'3\nTrue',tryIt:'Combine two sets of course names using | and check that every distinct course is included.',outputExplanation:'Union means in the first set or the second set, including values shared by both.'},
    {title:'08 · Find the intersection',code:'morning = {"Mira", "Dev", "Asha"}\nevening = {"Dev", "Asha", "Ravi"}\nshared = morning & evening\nprint(shared == {"Dev", "Asha"})',explanation:'Intersection finds only the elements present in both sets. The & operator is useful when comparing groups, such as learners enrolled in two courses or permissions shared by two roles.',whatPythonDoes:'Python compares membership in both sets and creates a new set containing Dev and Asha.',output:'True',tryIt:'Find the common programming languages in two sets.',outputExplanation:'Intersection means in the first set and in the second set.'},
  ];
  const exerciseRows = [
    ['01 · Create a set of ports','Create a set named ports containing "Kochi", "Mumbai", and "Chennai". Print the set.','A set containing Kochi, Mumbai, and Chennai','Use curly braces and comma-separated strings.'],
    ['02 · Count unique values','Create a set from {"north", "south", "north", "east", "south"} and print its length.','3','Repeated values count once in a set.'],
    ['03 · Convert a list to a set','Convert names = ["Mira", "Dev", "Mira", "Asha"] into a set named unique_names. Print its length.','3','Pass the list to set().'],
    ['04 · Check membership','For languages = {"Python", "SQL", "Java"}, print whether "Python" is in the set.','True','Use the in operator.'],
    ['05 · Check absence','For languages = {"Python", "SQL", "Java"}, print whether "Ruby" is not in the set.','True','Use not in.'],
    ['06 · Add a member','Start with crew = {"Mira", "Dev"}. Add "Asha" and print whether Asha is present.','True','Use crew.add("Asha").'],
    ['07 · Add a duplicate','Start with crew = {"Mira", "Dev"}. Add "Mira" again and print len(crew).','2','A set ignores an already-present value.'],
    ['08 · Remove a known member','Remove "Dev" from crew = {"Mira", "Dev", "Asha"}, then print whether Dev is present.','False','Use remove() when you know the member exists.'],
    ['09 · Discard a possibly missing member','Create crew = {"Mira", "Dev"}. Call crew.discard("Ravi") and print the length.','2','discard() does not raise an error for a missing value.'],
    ['10 · Find a union','Create a = {1, 2, 3} and b = {3, 4}. Print whether a | b equals {1, 2, 3, 4}.','True','Use | for union.'],
    ['11 · Find an intersection','Create a = {1, 2, 3} and b = {2, 3, 4}. Print whether a & b equals {2, 3}.','True','Use & for shared members.'],
    ['12 · Find a difference','Create north = {"Mira", "Dev", "Asha"} and south = {"Dev", "Ravi"}. Print north - south.','A set containing Mira and Asha','Difference keeps members in the left set that are not in the right set.'],
    ['13 · Find a symmetric difference','Create a = {1, 2, 3} and b = {3, 4}. Print whether a ^ b equals {1, 2, 4}.','True','Symmetric difference keeps values in either set but not both.'],
    ['14 · Test a subset','Create required = {"read", "write"} and granted = {"read", "write", "admin"}. Print required.issubset(granted).','True','A subset has every one of its members in the other set.'],
    ['15 · Test a superset','Using required = {"read", "write"} and granted = {"read", "write", "admin"}, print granted.issuperset(required).','True','A superset contains every member of the other set.'],
    ['16 · Clear a set','Create temporary = {"A", "B", "C"}, call clear(), and print its length.','0','clear() removes every member.'],
    ['17 · Use set comprehension','Create squares as a set containing the square of each number from 1 through 4. Print whether 16 is present.','True','Use {number ** 2 for number in range(1, 5)}.'],
    ['18 · Compare two course groups','Create python = {"Mira", "Dev", "Asha"} and sql = {"Dev", "Ravi"}. Print the number of learners in both courses.','1','Use intersection and len().'],
    ['19 · Remove duplicate sensor labels','Convert labels = ["temp", "pressure", "temp", "humidity", "pressure"] to a set and print its length.','3','Construct a set from the list.'],
    ['20 · Final unique crew challenge','Given morning = {"Mira", "Dev", "Asha"} and evening = {"Dev", "Ravi"}, calculate and print the total unique crew count, shared crew count, and morning-only crew count.','4\n1\n2','Use union, intersection, difference, and len() in that order.'],
  ];
  const exercises = exerciseRows.map(([title,prompt,expected,hint]) => ({title,prompt,expected,hint,starterCode:'# Write your solution below\n',points:5,correctExplanation:'Correct. Your code demonstrates the requested set operation and handles distinct membership as expected.',incorrectExplanation:`Review the set literal, membership test, or set operation. Hint: ${hint}`}));
  const quizzes = [
    {question:'What is the main property of a set?',options:['It stores distinct elements','It keeps values by numeric position','It allows duplicate keys','It automatically sorts every value'],correct:0,explanation:'A set represents distinct elements; repeated equal values do not create additional members.'},
    {question:'Which expression creates an empty set?',options:['{}','set()','[]','()'],correct:1,explanation:'{} creates an empty dictionary. Use set() to create an empty set.'},
    {question:'What does len({1, 2, 1, 3}) return?',options:['4','3','2','1'],correct:1,explanation:'The duplicate 1 is stored once, so the set has three distinct members.'},
    {question:'Which method adds one value to a set?',options:['append()','add()','insert()','push()'],correct:1,explanation:'Sets use add() to insert one member. append() is a list method.'},
    {question:'What is the difference between remove() and discard()?',options:['discard() never changes a set','remove() raises KeyError if the value is absent; discard() does not','remove() adds a value','They always behave identically'],correct:1,explanation:'remove() treats a missing value as an error; discard() safely does nothing when it is absent.'},
    {question:'Which operator calculates the union of two sets?',options:['&','-','|','^'],correct:2,explanation:'The | operator returns all distinct members from either set.'},
    {question:'Which operator finds members shared by two sets?',options:['&','|','+','/'],correct:0,explanation:'The & operator calculates intersection: values present in both sets.'},
    {question:'What does a - b contain?',options:['Every value from both sets','Values in a that are not in b','Only values shared by a and b','Values in b that are not in a'],correct:1,explanation:'Difference is directional: a - b keeps members of the left set that are absent from the right set.'},
    {question:'Can you access a set element using items[0]?',options:['Yes, sets are always indexed','Only after sorting','No, sets are not positional sequences','Only if the set has one element'],correct:2,explanation:'Sets do not provide positional indexing. Use membership tests or convert to an appropriate sequence if positions are required.'},
    {question:'Which value can be a set member?',options:['A list such as [1, 2]','A dictionary such as {"a": 1}','A tuple such as (1, 2)','A mutable set'],correct:2,explanation:'Set elements must be hashable. A tuple of hashable values is hashable, while lists, dictionaries, and sets are mutable and unhashable.'},
  ];
  const keyTerms = [
    {term:'Set',meaning:'An unordered collection of distinct, hashable elements.'},
    {term:'Element',meaning:'A value stored as a member of a set.'},
    {term:'Uniqueness',meaning:'The property that equal values do not appear as separate members.'},
    {term:'Hashable',meaning:'An object whose hash value remains stable during its lifetime and can be used as a set member or dictionary key.'},
    {term:'Membership',meaning:'Testing whether a value belongs to a set with in or not in.'},
    {term:'set()',meaning:'The built-in constructor used to create an empty set or convert an iterable to a set.'},
    {term:'add()',meaning:'Adds one element to a set.'},
    {term:'remove()',meaning:'Removes an element and raises KeyError if it is absent.'},
    {term:'discard()',meaning:'Removes an element if present and does nothing if it is absent.'},
    {term:'Union',meaning:'All distinct elements found in either set; written with | or union().'},
    {term:'Intersection',meaning:'Elements present in both sets; written with & or intersection().'},
    {term:'Difference',meaning:'Elements in the left set but not the right; written with - or difference().'},
    {term:'Symmetric difference',meaning:'Elements in either set but not both; written with ^.'},
    {term:'Subset',meaning:'A set whose every element is also present in another set.'},
    {term:'Superset',meaning:'A set that contains every element of another set.'},
    {term:'Set comprehension',meaning:'A concise expression that creates a set from an iterable, optionally applying a condition.'},
  ];
  const code = 'morning = {"Mira", "Dev", "Asha"}\nevening = {"Dev", "Ravi"}\nprint(len(morning | evening))\nprint(len(morning & evening))\nprint(len(morning - evening))';
  const lineByLine = [
    {line:1,code:'morning = {"Mira", "Dev", "Asha"}',explanation:'Python creates a set containing the three distinct names and binds it to morning.'},
    {line:2,code:'evening = {"Dev", "Ravi"}',explanation:'Python creates a second set. Dev appears in both sets, while Ravi appears only in evening.'},
    {line:3,code:'print(len(morning | evening))',explanation:'The union includes Mira, Dev, Asha, and Ravi. len() counts four unique members.'},
    {line:4,code:'print(len(morning & evening))',explanation:'The intersection contains only Dev, the name shared by both sets.'},
    {line:5,code:'print(len(morning - evening))',explanation:'The difference keeps members in morning but not evening: Mira and Asha.'},
  ];
  const deepDive = [
    {title:'1 · Why sets exist',body:'A set is useful when the question is about whether a value is present or which values are distinct, not about where a value sits. Imagine two registration lists that contain repeated names. If you need the unique attendees, a set expresses that requirement directly.',code:'registrations = ["Mira", "Dev", "Mira"]\nattendees = set(registrations)\nprint(len(attendees))',breakdown:[{part:'registrations',meaning:'The original list preserves all three entries, including the repeated Mira.'},{part:'set(registrations)',meaning:'Creates a new set with only the distinct names.'},{part:'len()',meaning:'Counts unique members in the set.'}],whatPythonDoes:'Python converts the list to a set containing Mira and Dev, so the length is 2.',tryIt:'Write a sentence describing a real situation where duplicates should count only once.'},
    {title:'2 · Set literals and empty sets',body:'A non-empty set literal uses curly braces and commas, such as {1, 2, 3}. Be careful with {}: Python reserves that syntax for an empty dictionary. To create an empty set, call set(). This difference matters when you initialise a collection and plan to add values later.',code:'numbers = {1, 2, 3}\nempty_set = set()\nempty_dictionary = {}\nprint(type(empty_set).__name__)\nprint(type(empty_dictionary).__name__)',breakdown:[{part:'{1, 2, 3}',meaning:'A non-empty set literal.'},{part:'set()',meaning:'Creates an empty set.'},{part:'{}',meaning:'Creates an empty dictionary, not a set.'}],whatPythonDoes:'Python creates a set and a dictionary, then prints their different type names.',tryIt:'Create an empty set named visited and add one location to it.'},
    {title:'3 · Duplicates and equality',body:'Sets use equality and hashing to determine whether an element is already represented. If you add an equal value again, the set does not gain another member. This is about equality, not simply about whether two pieces of source code look similar.',code:'codes = {101, 102, 101, 103}\ncodes.add(102)\nprint(len(codes))\nprint(101 in codes)',breakdown:[{part:'set literal',meaning:'Repeated integer values are represented once.'},{part:'add(102)',meaning:'Adding a member that already exists does not add a duplicate.'},{part:'membership',meaning:'The in operator checks whether the member is present.'}],whatPythonDoes:'Python keeps three distinct integers, and the membership test for 101 is True.',tryIt:'Add the same string to a set more than once and predict the length.'},
    {title:'4 · Membership tests',body:'Membership is one of the most common set operations. Use in when you want to know whether an element exists, and not in when you want to know whether it is absent. These tests return True or False and can be used directly in if statements.',code:'permitted = {"read", "write"}\npermission = "admin"\nif permission in permitted:\n    print("Allowed")\nelse:\n    print("Not allowed")',breakdown:[{part:'permitted',meaning:'The collection of accepted permission names.'},{part:'permission in permitted',meaning:'A Boolean test for membership.'},{part:'if / else',meaning:'Chooses a message based on the membership result.'}],whatPythonDoes:'Python checks whether admin is a member. It is not, so the else block runs.',tryIt:'Change permission to read and predict which message appears.'},
    {title:'5 · Change a set with methods',body:'add() inserts one member. remove() deletes a member but raises KeyError if it is missing. discard() deletes a member if present and otherwise leaves the set unchanged. clear() removes every member. These methods mutate the set they are called on.',code:'active = {"Mira", "Dev"}\nactive.add("Asha")\nactive.discard("Ravi")\nactive.remove("Dev")\nprint(active)',breakdown:[{part:'add()',meaning:'Adds Asha to the existing set.'},{part:'discard()',meaning:'Does nothing because Ravi is absent.'},{part:'remove()',meaning:'Removes Dev, which is present.'}],whatPythonDoes:'The final set contains Mira and Asha. Its display order is not guaranteed.',tryIt:'Use discard() for an optional removal and remove() for a required removal. Explain why you chose each.'},
    {title:'6 · Union and intersection',body:'Union combines membership from both sets. Intersection keeps only shared members. These operations create new sets, leaving the original input sets unchanged. The operators are | for union and & for intersection.',code:'frontend = {"HTML", "CSS", "JavaScript"}\nbackend = {"Python", "SQL", "JavaScript"}\nprint(frontend | backend)\nprint(frontend & backend)',breakdown:[{part:'frontend | backend',meaning:'All distinct technologies from either group.'},{part:'frontend & backend',meaning:'Only technologies present in both groups.'},{part:'new result sets',meaning:'The original sets are not mutated by these operators.'}],whatPythonDoes:'Python creates one combined set and one shared-members set. JavaScript appears once in the union and is the only intersection member.',tryIt:'Use two sets of hobbies and identify the shared hobbies and the complete unique collection.'},
    {title:'7 · Difference and symmetric difference',body:'Difference is directional. A - B means members in A that are not in B. Reversing the operands can produce a different result. Symmetric difference, written A ^ B, keeps members that occur in one set or the other but not in both.',code:'north = {"Mira", "Dev", "Asha"}\nsouth = {"Dev", "Ravi"}\nprint(north - south)\nprint(north ^ south)',breakdown:[{part:'north - south',meaning:'Names assigned to north but not south.'},{part:'north ^ south',meaning:'Names belonging to exactly one of the two groups.'},{part:'direction',meaning:'Changing the order of difference operands changes the meaning.'}],whatPythonDoes:'The difference contains Mira and Asha. The symmetric difference contains Mira, Asha, and Ravi.',tryIt:'Calculate both A - B and B - A for two small sets. Explain why the results differ.'},
    {title:'8 · Subsets, supersets, and comparisons',body:'A is a subset of B when every member of A is also a member of B. B is then a superset of A. Use <= or issubset() for subset checks and >= or issuperset() for superset checks. These comparisons are useful for permissions, required skills, and prerequisite checks.',code:'required = {"read", "write"}\ngranted = {"read", "write", "admin"}\nprint(required <= granted)\nprint(granted >= required)',breakdown:[{part:'required <= granted',meaning:'Checks whether all required permissions are granted.'},{part:'granted >= required',meaning:'Checks whether granted contains every required permission.'},{part:'Boolean result',meaning:'Both expressions are True for these sets.'}],whatPythonDoes:'Python verifies that read and write are members of granted.',tryIt:'Create a required-skills set and an available-skills set. Check whether the available skills cover every requirement.'},
    {title:'9 · Hashable elements and nested collections',body:'Set elements must be hashable. Immutable values such as integers, strings, and tuples containing hashable values can be members. Lists, dictionaries, and ordinary mutable sets cannot be members because they are unhashable. A frozenset is an immutable set and can be used as a member of another set.',code:'coordinates = {(18, 42), (5, 9)}\npermissions = frozenset({"read", "write"})\nroles = {permissions}\nprint((18, 42) in coordinates)\nprint(len(roles))',breakdown:[{part:'tuple coordinate',meaning:'A tuple of hashable integers can be a set element.'},{part:'frozenset',meaning:'An immutable set can itself be hashable when its members are hashable.'},{part:'list or dict',meaning:'A mutable list or dictionary cannot be added as a set member.'}],whatPythonDoes:'Python stores the coordinate tuple and the frozenset as members, then confirms the coordinate is present.',tryIt:'Try to add a list to a set and read the TypeError. Then use a tuple of the same values.'},
    {title:'10 · Set comprehensions and practical choices',body:'A set comprehension builds a set from an iterable in one expression. It can transform each item and can include an if condition. Use a set when uniqueness and membership are central. Use a list when order and repeated entries matter, and use a tuple for a fixed ordered record.',code:'numbers = [1, 2, 2, 3, 4, 4]\nsquares = {number ** 2 for number in numbers if number % 2 == 0}\nprint(squares)',breakdown:[{part:'for number in numbers',meaning:'Visits each source value.'},{part:'if number % 2 == 0',meaning:'Keeps only even source values.'},{part:'number ** 2',meaning:'Transforms each selected value into its square.'},{part:'set result',meaning:'Stores distinct results without promising a positional order.'}],whatPythonDoes:'Python selects 2, 4, and 4, squares them, and creates the set {4, 16}; the duplicate 16 is stored once.',tryIt:'Create a set comprehension that produces the unique first letters from a list of names.'},
  ];
  const playgrounds = [
    {title:'Set builder and duplicate lab',goal:'Create a set, add repeated values, and observe how uniqueness affects its length.',code:'crew = {"Mira", "Dev", "Mira"}\nprint(len(crew))\ncrew.add("Asha")\ncrew.add("Dev")\nprint(len(crew))',predict:'Predict both lengths before running the code.',change:'Add a new name and then add that same name again.',notice:'A set stores distinct members, so adding an existing value does not increase its length.'},
    {title:'Membership and cleanup lab',goal:'Check membership and compare remove() with discard().',code:'ports = {"Kochi", "Mumbai", "Chennai"}\nprint("Kochi" in ports)\nports.discard("Goa")\nports.remove("Mumbai")\nprint("Mumbai" in ports)',predict:'Predict which membership checks are True or False.',change:'Try discard() with another missing value. Then test remove() with a missing value in a separate run.',notice:'discard() tolerates an absent member; remove() raises KeyError.'},
    {title:'Set operations explorer',goal:'Compare union, intersection, difference, and symmetric difference.',code:'morning = {"Mira", "Dev", "Asha"}\nevening = {"Dev", "Ravi"}\nprint(morning | evening)\nprint(morning & evening)\nprint(morning - evening)\nprint(morning ^ evening)',predict:'Predict the membership of each result before running.',change:'Move one name from one group to the other and compare the results.',notice:'Each operator asks a different membership question; difference is directional.'},
    {title:'Set comprehension and hashability lab',goal:'Build a set from transformed data and inspect which values can be members.',code:'readings = [2, 3, 2, 4, 3]\nsquares = {value ** 2 for value in readings}\nprint(squares)\ncoordinates = {(1, 2), (3, 4)}\nprint((1, 2) in coordinates)',predict:'Predict the unique square values and the membership result.',change:'Try adding [5, 6] to coordinates in a separate run, then replace it with (5, 6).',notice:'Set comprehensions create distinct results, and set members must be hashable.'},
  ];
  const lessonCheckpoint = {title:'Before you leave Lesson 8',checks:['I can create a non-empty set and an empty set.','I understand why {} creates a dictionary rather than a set.','I can explain why duplicate values are represented once.','I can convert a list or another iterable into a set.','I can check membership with in and not in.','I can add and remove members with add(), remove(), and discard().','I can calculate union, intersection, difference, and symmetric difference.','I can test subset and superset relationships.','I understand that set elements must be hashable.','I can choose a set when uniqueness and membership matter more than positional order.']};
  return {...guide,opening:'In this lesson, you will learn how Python sets store distinct values and make membership checks and group comparisons straightforward. You will create sets, remove duplicates, add and remove members, convert lists into sets, and practise union, intersection, difference, symmetric difference, subset, and superset operations. You will also learn why sets do not use positional indexes and why their elements must be hashable.',question:'Why remove duplicates instead of merely checking them later?',why:'A set represents membership directly when repeated copies of the same value carry no extra meaning. It is useful for unique registrations, tags, permissions, categories, and comparing groups.',steps:['Create a non-empty set with curly braces and comma-separated hashable values.','Create an empty set with set(); remember that {} creates an empty dictionary.','Convert a list or another iterable with set() to remove duplicate values.','Use len() to count distinct members and in or not in to check membership.','Add one member with add(); adding an existing member does not create a duplicate.','Remove a required member with remove() or an optional member with discard().','Combine groups with union (|), intersection (&), difference (-), and symmetric difference (^).','Check group relationships with subset and superset comparisons.','Use set comprehensions to transform values while keeping only distinct results.','Remember that sets are not positional sequences and that every element must be hashable.'],code,whatPythonDoes:'Python creates two sets of crew names, combines them to count all unique people, finds the shared names, and calculates who belongs only to the morning group.',examples,deepDive,lineByLine,keyTerms,playgrounds,exercises,additionalExercises:exercises,quizzes,quiz:quizzes[0],prediction:{question:'What is the length of {"Mira", "Dev", "Mira", "Asha"}?',options:['4','3','2','1'],correct:1,explanation:'The repeated Mira is represented once, so the set contains three distinct members.'},lessonCheckpoint,nextIdea:'You can now represent unique values and compare groups with set operations. Next, you will learn dictionaries, which connect keys to values so data can be retrieved by meaning.'} as TeachingGuide;
};

export const teachingGuide: Record<number, TeachingGuide> = Object.fromEntries(
  Object.entries(rawTeachingGuide).map(([lessonNumber, guide]) => [
    Number(lessonNumber),
    addThirtyDayCurriculumCoverage(
      Number(lessonNumber),
      Number(lessonNumber) === 1
        ? completeFirstLessonDepth(completeTeachingGuide(guide))
        : Number(lessonNumber) === 2
          ? completeLessonTwoDepth(authorLessonTwoExamples(authorTopicSpecificDepth(2, completeTeachingGuide(guide))))
          : Number(lessonNumber) === 3
            ? completeLessonThreeDepth(authorTopicSpecificDepth(3, completeTeachingGuide(guide)))
            : Number(lessonNumber) === 4
              ? completeLessonFourDepth(authorTopicSpecificDepth(4, completeTeachingGuide(guide)))
              : Number(lessonNumber) === 5
                ? completeLessonFiveDepth(authorTopicSpecificDepth(5, completeTeachingGuide(guide)))
                : Number(lessonNumber) === 6
                  ? completeLessonSixDepth(authorTopicSpecificDepth(6, completeTeachingGuide(guide)))
                  : Number(lessonNumber) === 7
                    ? completeLessonSevenDepth(authorTopicSpecificDepth(7, completeTeachingGuide(guide)))
                    : Number(lessonNumber) === 8
                      ? completeLessonEightDepth(authorTopicSpecificDepth(8, completeTeachingGuide(guide)))
                      : authorTopicSpecificDepth(Number(lessonNumber), completeTeachingGuide(guide)),
    ),
  ]),
) as Record<number, TeachingGuide>
