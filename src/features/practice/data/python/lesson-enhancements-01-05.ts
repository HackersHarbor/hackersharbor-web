
import type { TeachingGuide } from '../../types/practice.types'

/**
 * Detailed teaching enhancements for Python Practice lessons 1–5.
 *
 * This module deliberately keeps the original teaching-guide.ts untouched.
 * It will be merged into the existing guide in the next step.
 */
export const lessonEnhancements01To05: Record<
  number,
  Partial<TeachingGuide>
> = {
  // ---------------------------------------------------------------------------
  // LESSON 1 — FIRST CONTACT
  // ---------------------------------------------------------------------------
  1: {
    learningObjectives: [
      'Understand what a Python program is.',
      'Recognise a Python instruction and a function call.',
      'Use print() to display text, numbers, and Boolean values.',
      'Distinguish source code from program output.',
      'Understand the difference between a string and a number.',
      'Predict what a short program will display before running it.',
      'Recognise comments and basic Python syntax.',
    ],
    prerequisites: [
      'No previous programming experience is required.',
      'You only need to be comfortable reading simple text and numbers.',
    ],
    keyTerms: [
      {
        term: 'Program',
        meaning:
          'A set of instructions that a computer follows to perform a task.',
        example: 'print("Hello")',
      },
      {
        term: 'Source code',
        meaning:
          'The instructions written by a programmer before the program runs.',
        example: 'print("Harbor ready")',
      },
      {
        term: 'Output',
        meaning:
          'The visible result produced when a program runs.',
        example: 'Harbor ready',
      },
      {
        term: 'Function',
        meaning:
          'A reusable piece of code that performs a particular task.',
        example: 'print("Online")',
      },
      {
        term: 'String',
        meaning:
          'A value containing text, written inside quotation marks.',
        example: '"Python"',
      },
      {
        term: 'Integer',
        meaning:
          'A whole-number value without a decimal component.',
        example: '42',
      },
      {
        term: 'Comment',
        meaning:
          'A note for people reading the code. Python ignores it during execution.',
        example: '# Check the system status',
      },
      {
        term: 'Expression',
        meaning:
          'A piece of code Python evaluates to produce a value.',
        example: '7 + 8',
      },
    ],
    guidedSteps: [
      {
        number: 1,
        title: 'Read the instruction',
        instruction:
          'Look at the code before running it. Identify the function name, the parentheses, and the value inside them.',
        code: 'print("Hello, Harbor")',
        explanation:
          'The word print is the function being called. The parentheses contain the value that print receives. The quoted text is a string.',
        expectedOutput: 'Hello, Harbor',
        whyItMatters:
          'Reading code before running it helps you understand what you are asking Python to do.',
        checkpoint:
          'Can you point to the function name and the string value?',
      },
      {
        number: 2,
        title: 'Run the instruction',
        instruction:
          'Run the code and compare the output with your prediction.',
        code: 'print("Python is running")',
        explanation:
          'Python evaluates the string and passes it to print(). The function displays the characters in the console.',
        expectedOutput: 'Python is running',
        whyItMatters:
          'The output is evidence of what happened after Python executed your instruction.',
        checkpoint:
          'Does the console show the same text that appears inside the quotation marks?',
      },
      {
        number: 3,
        title: 'Print a number',
        instruction:
          'Remove the quotation marks around 42. Run both versions and compare them.',
        code: 'print(42)\nprint("42")',
        explanation:
          'The first line passes an integer to print(). The second passes a string. They look similar when displayed, but they are different kinds of values.',
        expectedOutput: '42\n42',
        whyItMatters:
          'Understanding the difference between text and numbers prevents many beginner mistakes.',
        checkpoint:
          'Which line contains a string? Which line contains an integer?',
      },
      {
        number: 4,
        title: 'Let Python calculate',
        instruction:
          'Put an arithmetic expression inside print(). Predict the result before running it.',
        code: 'print(7 + 8)',
        explanation:
          'Python evaluates 7 + 8 first. The result is 15, which is then displayed.',
        expectedOutput: '15',
        whyItMatters:
          'A program can calculate values instead of only displaying values that you already know.',
        checkpoint:
          'What does Python calculate before print() displays anything?',
      },
      {
        number: 5,
        title: 'Use comments',
        instruction:
          'Add a comment above the print statement. Run the program and observe what appears.',
        code: '# Report the system status\nprint("READY")',
        explanation:
          'The hash symbol starts a comment. Python ignores the comment during execution and runs the print statement.',
        expectedOutput: 'READY',
        whyItMatters:
          'Comments explain the intention behind code without changing the program output.',
        checkpoint:
          'Why does the comment not appear in the console?',
      },
    ],
    reference: {
      title: 'First Contact — Quick Reference',
      introduction:
        'Use this reference when you need to remember the basic structure of a Python instruction.',
      entries: [
        {
          title: 'Display text',
          description: 'Display a string in the console.',
          syntax: 'print("your message")',
          example: 'print("Hello")',
          expectedOutput: 'Hello',
        },
        {
          title: 'Display a number',
          description: 'Display a numeric value.',
          syntax: 'print(number)',
          example: 'print(42)',
          expectedOutput: '42',
        },
        {
          title: 'Display a calculation',
          description: 'Evaluate an expression and display its result.',
          syntax: 'print(expression)',
          example: 'print(10 + 5)',
          expectedOutput: '15',
        },
        {
          title: 'Display multiple values',
          description:
            'Pass multiple values to print(). By default, Python separates them with a space.',
          syntax: 'print(value1, value2)',
          example: 'print("Dock", "Open")',
          expectedOutput: 'Dock Open',
        },
        {
          title: 'Write a comment',
          description: 'Add a note that Python ignores during execution.',
          syntax: '# comment',
          example: '# Start the status report\nprint("READY")',
          expectedOutput: 'READY',
        },
        {
          title: 'Create a new output line',
          description:
            'Use the newline escape sequence inside a string.',
          syntax: '"first line\\nsecond line"',
          example: 'print("Harbor\\nOnline")',
          expectedOutput: 'Harbor\nOnline',
        },
      ],
      quickRules: [
        'Text values need matching quotation marks.',
        'Numbers do not need quotation marks.',
        'Function calls use parentheses.',
        'Python normally executes statements from top to bottom.',
        'Comments begin with #.',
        'print() displays values; it does not automatically save them.',
      ],
      relatedLessons: [2, 3, 4, 5],
    },
    quizzes: [
      {
        question:
          'What is the purpose of print("Harbor ready")?',
        options: [
          'To display the text Harbor ready',
          'To create a variable named print',
          'To save a file named Harbor ready',
          'To ask the user for input',
        ],
        correct: 0,
        explanation:
          'print() displays the value passed to it. Here, that value is the string "Harbor ready".',
        optionExplanations: [
          'Correct. print() sends the string to the console.',
          'print is a built-in function name, not a variable created by this statement.',
          'The statement does not save a file.',
          'input() is commonly used to receive text from a user.',
        ],
      },
      {
        question: 'Which expression performs numeric addition?',
        options: [
          '"7" + "8"',
          '7 + 8',
          '"7" + 8',
          'print("7", "8")',
        ],
        correct: 1,
        explanation:
          'Both operands are integers, so + performs numeric addition and produces 15.',
      },
      {
        question: 'What does Python do with a comment beginning with #?',
        options: [
          'Executes it as a command',
          'Displays it automatically',
          'Ignores it during normal execution',
          'Converts it into a string',
        ],
        correct: 2,
        explanation:
          'A comment is intended for people reading the code. Python does not execute the comment as a statement.',
      },
      {
        question: 'What is the output of print(2 + 3 * 4)?',
        options: ['20', '14', '24', '9'],
        correct: 1,
        explanation:
          'Multiplication happens before addition. Python calculates 3 * 4 first, then adds 2.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // LESSON 2 — GIVING DATA A SHAPE
  // ---------------------------------------------------------------------------
  2: {
    opening:
      'Imagine a harbor system that needs to remember the crew count, the vessel name, and whether the dock is open. You could write those values directly into every instruction, but that quickly becomes confusing. Variables solve this problem. A variable gives a meaningful name to a value so your program can use it again, update it, and explain what the data represents. In this lesson, you will learn assignment one small step at a time.',
    learningObjectives: [
      'Understand what a variable name represents.',
      'Assign values using the = operator.',
      'Read assignment statements from right to left in terms of evaluation.',
      'Use descriptive variable names.',
      'Update an existing variable.',
      'Recognise common Python value types.',
      'Understand that = assigns a value while == compares values.',
      'Use type() to inspect a value type.',
    ],
    prerequisites: [
      'Know how to run a Python instruction.',
      'Know how print() displays a value.',
      'Understand the difference between quoted text and a number.',
    ],
    keyTerms: [
      {
        term: 'Variable',
        meaning:
          'A name that refers to a value so your program can use that value later.',
        example: 'crew_size = 4',
      },
      {
        term: 'Assignment',
        meaning:
          'An operation that binds a name to the value produced by an expression.',
        example: 'score = 100',
      },
      {
        term: 'Identifier',
        meaning:
          'The name used for a variable, function, class, or another Python object.',
        example: 'player_score',
      },
      {
        term: 'Integer',
        meaning: 'A whole-number value.',
        example: 'crew_size = 4',
      },
      {
        term: 'Float',
        meaning: 'A number that can contain a decimal component.',
        example: 'temperature = 28.5',
      },
      {
        term: 'Boolean',
        meaning: 'A truth value represented by True or False.',
        example: 'is_open = True',
      },
      {
        term: 'Type',
        meaning:
          'The category of a value, such as int, float, str, or bool.',
        example: 'type(crew_size)',
      },
      {
        term: 'Reassignment',
        meaning:
          'Giving an existing variable name a new value.',
        example: 'crew_size = 5',
      },
    ],
    guidedSteps: [
      {
        number: 1,
        title: 'Create your first variable',
        instruction:
          'Write a descriptive name, followed by =, followed by a value.',
        code: 'crew_size = 4\nprint(crew_size)',
        explanation:
          'Python evaluates the value 4 and associates it with the name crew_size. The next line looks up that name and displays its value.',
        expectedOutput: '4',
        whyItMatters:
          'A name lets you use a value without repeatedly typing the original value.',
        checkpoint:
          'Which part is the variable name? Which part is the assigned value?',
      },
      {
        number: 2,
        title: 'Understand the assignment symbol',
        instruction:
          'Read the right side first, then understand what happens to the name on the left.',
        code: 'harbor_name = "North Harbor"\nprint(harbor_name)',
        explanation:
          'The string "North Harbor" is evaluated first. The result is then assigned to harbor_name. The equals sign in an assignment does not mean mathematical equality.',
        expectedOutput: 'North Harbor',
        whyItMatters:
          'Understanding assignment helps you read almost every Python program.',
        checkpoint:
          'What value is assigned to harbor_name?',
      },
      {
        number: 3,
        title: 'Give variables useful names',
        instruction:
          'Compare a vague name with a descriptive name.',
        code: 'x = 12\navailable_docks = 12\nprint(available_docks)',
        explanation:
          'Both names can refer to the integer 12. The second name explains what the number means to a person reading the program.',
        expectedOutput: '12',
        whyItMatters:
          'Readable names reduce confusion when a program grows.',
        checkpoint:
          'Which variable name would you rather see in a large project?',
      },
      {
        number: 4,
        title: 'Update a variable',
        instruction:
          'Assign a new value to a variable that already exists.',
        code: 'crew_size = 4\ncrew_size = 6\nprint(crew_size)',
        explanation:
          'The second assignment updates the value associated with crew_size. The final print displays the current value.',
        expectedOutput: '6',
        whyItMatters:
          'Programs often need to represent changing information.',
        checkpoint:
          'Why does the output show 6 rather than 4?',
      },
      {
        number: 5,
        title: 'Use a variable in a calculation',
        instruction:
          'Create two variables and use them in an expression.',
        code: 'capacity = 12\noccupied = 7\navailable = capacity - occupied\nprint(available)',
        explanation:
          'Python looks up the values of capacity and occupied, subtracts them, and assigns the result to available.',
        expectedOutput: '5',
        whyItMatters:
          'Variables let calculations describe real information rather than unexplained numbers.',
        checkpoint:
          'If occupied becomes 9, what should available become?',
      },
      {
        number: 6,
        title: 'Inspect a value type',
        instruction:
          'Use type() to ask Python what kind of value a variable refers to.',
        code: 'crew_size = 4\nharbor_name = "North Harbor"\nprint(type(crew_size))\nprint(type(harbor_name))',
        explanation:
          'type() returns information about the kind of object. An integer is represented by int, while text is represented by str.',
        expectedOutput: "<class 'int'>\n<class 'str'>",
        whyItMatters:
          'Knowing the type of a value helps you choose operations that make sense.',
        checkpoint:
          'Which variable contains text?',
      },
      {
        number: 7,
        title: 'Distinguish assignment from comparison',
        instruction:
          'Compare = and ==. They have different jobs.',
        code: 'crew_size = 4\nprint(crew_size == 4)\nprint(crew_size == 5)',
        explanation:
          '= assigns a value. == compares two values and produces a Boolean result.',
        expectedOutput: 'True\nFalse',
        whyItMatters:
          'Confusing assignment and comparison is a common source of beginner errors.',
        checkpoint:
          'Which operator would you use to check whether crew_size equals 4?',
      },
    ],
    examples: [
      {
        title: 'A name for a number',
        code: 'crew_size = 4\nprint(crew_size)',
        explanation:
          'The variable crew_size refers to the integer 4. You can use the name wherever you need that value.',
        expectedOutput: '4',
        whatPythonDoes:
          'Python evaluates 4, binds the name crew_size to that value, then retrieves it for print().',
        tryIt: 'Change 4 to 8. Keep the variable name the same.',
        lineByLine: [
          {
            code: 'crew_size = 4',
            explanation:
              'Create the name crew_size and assign the integer 4.',
          },
          {
            code: 'print(crew_size)',
            explanation:
              'Look up the value associated with crew_size and display it.',
            result: '4',
          },
        ],
      },
      {
        title: 'Store text',
        code: 'vessel_name = "Aurora"\nprint(vessel_name)',
        explanation:
          'A variable can refer to text just as easily as it can refer to a number.',
        expectedOutput: 'Aurora',
        whatPythonDoes:
          'Python creates a string and associates it with vessel_name.',
        tryIt: 'Replace Aurora with another vessel name.',
      },
      {
        title: 'Store a decimal number',
        code: 'temperature = 28.5\nprint(temperature)',
        explanation:
          'A decimal number is commonly represented by the float type.',
        expectedOutput: '28.5',
        whatPythonDoes:
          'Python creates a floating-point value and associates it with temperature.',
        tryIt: 'Change the temperature to 31.75.',
      },
      {
        title: 'Store a Boolean',
        code: 'is_dock_open = True\nprint(is_dock_open)',
        explanation:
          'Boolean values represent a true or false state.',
        expectedOutput: 'True',
        whatPythonDoes:
          'Python associates the Boolean value True with the variable name.',
        tryIt: 'Change True to False.',
      },
      {
        title: 'Update a value',
        code: 'score = 10\nscore = 25\nprint(score)',
        explanation:
          'A variable can be reassigned. The final value is the one retrieved by the print statement.',
        expectedOutput: '25',
        whatPythonDoes:
          'The second assignment updates the value associated with score.',
        tryIt: 'Add a third assignment before print().',
      },
      {
        title: 'Use a variable more than once',
        code: 'price = 50\nquantity = 3\ntotal = price * quantity\nprint(total)',
        explanation:
          'Variables make it possible to build a calculation from named pieces of information.',
        expectedOutput: '150',
        whatPythonDoes:
          'Python retrieves 50 and 3, multiplies them, and assigns the result to total.',
        tryIt: 'Change quantity to 5.',
      },
      {
        title: 'Combine text and a variable',
        code: 'vessel_name = "Aurora"\nprint("Welcome, " + vessel_name)',
        explanation:
          'The + operator joins strings. The variable contributes its string value.',
        expectedOutput: 'Welcome, Aurora',
        whatPythonDoes:
          'Python retrieves the value of vessel_name and concatenates it with the first string.',
        tryIt: 'Change the vessel name.',
      },
      {
        title: 'Inspect a type',
        code: 'distance = 12.5\nprint(type(distance))',
        explanation:
          'type() helps you inspect the kind of value stored in a variable.',
        expectedOutput: "<class 'float'>",
        whatPythonDoes:
          'Python returns the type object associated with the value 12.5.',
        tryIt: 'Change 12.5 to 12 and inspect the type again.',
      },
    ],
    exercises: [
      {
        title: 'Create a crew variable',
        prompt:
          'Create a variable named crew_size, assign it the integer 8, and print the variable.',
        hint:
          'Start with crew_size = 8. Then pass crew_size to print().',
        expected: '8',
        starterCode: '# Create and print crew_size\n',
        points: 10,
        guidedHints: [
          'A variable assignment has a name on the left side.',
          'Use a single equals sign to assign the value.',
          'Print the variable name, not the text "crew_size".',
        ],
        solution:
          'crew_size = 8\nprint(crew_size)',
        correctExplanation:
          'Correct. You created a variable and displayed the value associated with it.',
        incorrectExplanation:
          'Check the spelling of crew_size, use = for assignment, and make sure print() receives the variable name.',
        solutionBreakdown: [
          {
            code: 'crew_size = 8',
            explanation:
              'Assign the integer 8 to the name crew_size.',
          },
          {
            code: 'print(crew_size)',
            explanation:
              'Retrieve the value and display it.',
            result: '8',
          },
        ],
      },
      {
        title: 'Calculate remaining capacity',
        prompt:
          'Create capacity with the value 20 and occupied with the value 13. Calculate the remaining places in a variable named available, then print available.',
        hint:
          'Subtract occupied from capacity.',
        expected: '7',
        starterCode:
          'capacity = 20\noccupied = 13\n# Calculate and print available\n',
        points: 10,
        guidedHints: [
          'Create the two variables exactly as described.',
          'The calculation is capacity - occupied.',
          'Assign the result to available.',
        ],
        solution:
          'capacity = 20\noccupied = 13\navailable = capacity - occupied\nprint(available)',
        correctExplanation:
          'Correct. The calculation uses the values stored in the two variables.',
        incorrectExplanation:
          'Check that you subtract occupied from capacity, assign the result to available, and print available.',
      },
      {
        title: 'Update a variable',
        prompt:
          'Create a variable named status_code with the value 1. Reassign it the value 200. Print the final value.',
        hint:
          'Use two assignment statements with the same variable name.',
        expected: '200',
        starterCode: '# Create and update status_code\n',
        points: 10,
        guidedHints: [
          'The first assignment should use status_code = 1.',
          'The second assignment should use status_code = 200.',
          'Print the variable after both assignments.',
        ],
        solution:
          'status_code = 1\nstatus_code = 200\nprint(status_code)',
        correctExplanation:
          'Correct. The second assignment updates the value associated with status_code.',
        incorrectExplanation:
          'Make sure the second assignment occurs before print(). The final value should be 200.',
      },
      {
        title: 'Build a readable report',
        prompt:
          'Create vessel_name with the string "Aurora" and crew_size with the integer 6. Print the vessel name on the first line and the crew size on the second line.',
        hint:
          'Use two print() calls, one for each variable.',
        expected: 'Aurora\n6',
        starterCode:
          'vessel_name = "Aurora"\ncrew_size = 6\n# Print the two values\n',
        points: 10,
        guidedHints: [
          'The vessel name needs quotation marks.',
          'The crew size is a number, so it does not need quotation marks.',
          'Use one print() statement per output line.',
        ],
        solution:
          'vessel_name = "Aurora"\ncrew_size = 6\nprint(vessel_name)\nprint(crew_size)',
        correctExplanation:
          'Correct. The program stores two different types of data and displays them in the requested order.',
        incorrectExplanation:
          'Check that vessel_name is text, crew_size is an integer, and each variable is printed on its own line.',
      },
    ],
    quizzes: [
      {
        question: 'What does this statement do: crew_size = 4?',
        options: [
          'Assigns the integer 4 to the name crew_size',
          'Checks whether crew_size equals 4',
          'Prints the number 4',
          'Creates a function named crew_size',
        ],
        correct: 0,
        explanation:
          'A single equals sign performs assignment. It associates the value on the right with the name on the left.',
      },
      {
        question: 'Which is the clearest variable name?',
        options: [
          'x',
          'thing',
          'available_docks',
          'aaa',
        ],
        correct: 2,
        explanation:
          'available_docks communicates what the value represents.',
      },
      {
        question: 'What is printed by this code?\nscore = 10\nscore = 25\nprint(score)',
        options: ['10', '25', '35', 'score'],
        correct: 1,
        explanation:
          'The second assignment updates score to 25. That is the value displayed.',
      },
      {
        question: 'Which operator checks whether two values are equal?',
        options: ['=', '==', '!=', '>='],
        correct: 1,
        explanation:
          'The equality comparison operator is ==. A single = is used for assignment.',
      },
      {
        question: 'What type does type("Harbor") identify?',
        options: ['int', 'float', 'bool', 'str'],
        correct: 3,
        explanation:
          'Quoted text is a string, and Python uses the type name str.',
      },
    ],
    reference: {
      title: 'Giving Data a Shape — Quick Reference',
      introduction:
        'Variables let you give values meaningful names. Use this reference to remember assignment, naming, and basic types.',
      entries: [
        {
          title: 'Create a variable',
          description: 'Assign a value to a new name.',
          syntax: 'name = value',
          example: 'crew_size = 4',
        },
        {
          title: 'Assign text',
          description: 'Store a string value.',
          syntax: 'name = "text"',
          example: 'vessel_name = "Aurora"',
        },
        {
          title: 'Assign a decimal',
          description: 'Store a floating-point number.',
          syntax: 'name = decimal',
          example: 'temperature = 28.5',
        },
        {
          title: 'Assign a Boolean',
          description: 'Store a true or false value.',
          syntax: 'name = True',
          example: 'is_open = True',
        },
        {
          title: 'Update a variable',
          description: 'Assign a new value to an existing name.',
          syntax: 'name = new_value',
          example: 'crew_size = 6',
        },
        {
          title: 'Inspect a type',
          description: 'Ask Python what type a value has.',
          syntax: 'type(value)',
          example: 'print(type(crew_size))',
          expectedOutput: "<class 'int'>",
        },
        {
          title: 'Compare two values',
          description: 'Use == to test equality.',
          syntax: 'value1 == value2',
          example: 'print(crew_size == 4)',
          expectedOutput: 'False',
        },
      ],
      quickRules: [
        'Use = to assign a value.',
        'Use == to compare two values.',
        'Variable names are case-sensitive.',
        'Use descriptive names such as total_price or crew_size.',
        'Do not put quotation marks around a variable name when you want its value.',
        'A variable can be reassigned.',
        'Use type() when you need to inspect a value type.',
      ],
      relatedLessons: [1, 3, 4, 5],
    },
  },

  // ---------------------------------------------------------------------------
  // LESSON 3 — SPEAKING PYTHON CLEARLY
  // ---------------------------------------------------------------------------
  3: {
    opening:
      'Python is designed to be readable, but readable does not mean that Python can guess what you intended. Every instruction must follow rules. Those rules are called syntax. Indentation tells Python which instructions belong together. Names must follow identifier rules. Comments explain your thinking to other people. Input lets a program receive information, and None represents the absence of a value. This lesson teaches you to read and write Python in a way both the interpreter and another developer can understand.',
    learningObjectives: [
      'Understand syntax as the rules that make code valid.',
      'Recognise common syntax mistakes.',
      'Use indentation to define code blocks.',
      'Write comments that explain intent.',
      'Choose valid, descriptive identifiers.',
      'Recognise reserved Python keywords.',
      'Understand that input() returns text.',
      'Convert input text to a number when necessary.',
      'Recognise None as the absence of a value.',
    ],
    prerequisites: [
      'Understand print() and basic Python statements.',
      'Know how to create and use variables.',
    ],
    keyTerms: [
      {
        term: 'Syntax',
        meaning:
          'The rules that determine how Python code must be written.',
        example: 'print("Hello")',
      },
      {
        term: 'Indentation',
        meaning:
          'Leading whitespace used to show which statements belong to a code block.',
        example: 'if ready:\n    print("Go")',
      },
      {
        term: 'Comment',
        meaning:
          'A note for people reading code, beginning with #.',
        example: '# Check whether the dock is open',
      },
      {
        term: 'Identifier',
        meaning:
          'A valid name used to refer to something in a program.',
        example: 'dock_status',
      },
      {
        term: 'Keyword',
        meaning:
          'A reserved word with a special meaning in Python.',
        example: 'if, else, for, while, def',
      },
      {
        term: 'input()',
        meaning:
          'A built-in function that reads text entered by a user.',
        example: 'name = input("Name: ")',
      },
      {
        term: 'Type conversion',
        meaning:
          'Changing a value from one type to another.',
        example: 'age = int("25")',
      },
      {
        term: 'None',
        meaning:
          'A special Python value representing the absence of a value.',
        example: 'result = None',
      },
      {
        term: 'SyntaxError',
        meaning:
          'An error raised when Python cannot understand the written structure of code.',
        example: 'print("Hello"',
      },
    ],
    guidedSteps: [
      {
        number: 1,
        title: 'Recognise valid syntax',
        instruction:
          'Compare a complete function call with one that is missing a closing parenthesis.',
        code: 'print("Harbor ready")',
        explanation:
          'The function call begins with print( and closes with ). The string also has matching quotation marks.',
        expectedOutput: 'Harbor ready',
        whyItMatters:
          'Python must be able to parse the instruction before it can execute it.',
        checkpoint:
          'Can you identify the opening and closing parentheses?',
      },
      {
        number: 2,
        title: 'Understand indentation',
        instruction:
          'Notice that the print statement is indented because it belongs inside the if block.',
        code: 'is_open = True\n\nif is_open:\n    print("The dock is open")',
        explanation:
          'The colon begins the block. The indented statement belongs to that block and runs when the condition is true.',
        expectedOutput: 'The dock is open',
        whyItMatters:
          'Indentation is part of Python syntax, not merely visual decoration.',
        checkpoint:
          'Which line belongs inside the if block?',
      },
      {
        number: 3,
        title: 'Write a comment',
        instruction:
          'Add a useful note above the instruction it describes.',
        code: '# Display the current vessel\nvessel_name = "Aurora"\nprint(vessel_name)',
        explanation:
          'The comment communicates intent to a reader. It does not change the program output.',
        expectedOutput: 'Aurora',
        whyItMatters:
          'Good comments explain why code exists or what a non-obvious section is doing.',
        checkpoint:
          'Which line is ignored during execution?',
      },
      {
        number: 4,
        title: 'Choose a valid identifier',
        instruction:
          'Use a descriptive name that begins with a letter or underscore and contains no spaces.',
        code: 'dock_status = "open"\nprint(dock_status)',
        explanation:
          'Python identifiers can contain letters, digits, and underscores, but cannot begin with a digit or contain spaces.',
        expectedOutput: 'open',
        whyItMatters:
          'Valid, descriptive identifiers make code easier to understand and maintain.',
        checkpoint:
          'Why is dock_status valid but 2dock_status invalid?',
      },
      {
        number: 5,
        title: 'Read text with input()',
        instruction:
          'Use input() to receive a value. This example is interactive, so enter a name when prompted.',
        code: 'name = input("Enter your name: ")\nprint("Welcome, " + name)',
        explanation:
          'input() displays a prompt and waits for text. The returned text is assigned to name.',
        expectedOutput:
          'The output depends on the text entered by the learner.',
        whyItMatters:
          'Input allows a program to respond to information supplied at runtime.',
        checkpoint:
          'What kind of value does input() return?',
      },
      {
        number: 6,
        title: 'Convert input text to a number',
        instruction:
          'Use int() when the input should represent a whole number.',
        code: 'age_text = "25"\nage = int(age_text)\nprint(age + 1)',
        explanation:
          'The original value is text. int() converts valid integer text into an integer so arithmetic can be performed.',
        expectedOutput: '26',
        whyItMatters:
          'Input values often need conversion before mathematical operations.',
        checkpoint:
          'Why would "25" + 1 not perform numeric addition?',
      },
      {
        number: 7,
        title: 'Understand None',
        instruction:
          'Assign None to a variable and check whether it represents the absence of a value.',
        code: 'result = None\nprint(result is None)',
        explanation:
          'None is a special singleton value. The is operator checks whether result refers to that None object.',
        expectedOutput: 'True',
        whyItMatters:
          'None is useful when a value has not been supplied, calculated, or found.',
        checkpoint:
          'Is None the same as False, zero, or the string "None"?',
      },
    ],
    examples: [
      {
        title: 'A complete function call',
        code: 'print("Python understands this")',
        explanation:
          'The parentheses and quotation marks are balanced, so Python can parse the statement.',
        expectedOutput: 'Python understands this',
        whatPythonDoes:
          'Python parses the call, evaluates the string, and executes print().',
        tryIt: 'Remove one closing parenthesis and observe the error.',
      },
      {
        title: 'Indentation creates a block',
        code: 'ready = True\nif ready:\n    print("Ready to launch")',
        explanation:
          'The indented print statement belongs to the if block.',
        expectedOutput: 'Ready to launch',
        whatPythonDoes:
          'Python evaluates ready, sees that the condition is true, and executes the indented statement.',
        tryIt: 'Change ready to False and predict the output.',
        lineByLine: [
          {
            code: 'ready = True',
            explanation: 'Store a Boolean value in ready.',
          },
          {
            code: 'if ready:',
            explanation: 'Begin a conditional block.',
          },
          {
            code: '    print("Ready to launch")',
            explanation:
              'This indented instruction runs only when ready is true.',
            result: 'Ready to launch',
          },
        ],
      },
      {
        title: 'Comments explain intent',
        code: '# Save the current status\nstatus = "open"\nprint(status)',
        explanation:
          'The comment explains what the next statement represents.',
        expectedOutput: 'open',
        whatPythonDoes:
          'Python ignores the comment, assigns the string, and prints the variable.',
        tryIt: 'Write a different comment without changing the output.',
      },
      {
        title: 'Valid descriptive names',
        code: 'available_docks = 12\nprint(available_docks)',
        explanation:
          'The name uses lowercase words separated by an underscore.',
        expectedOutput: '12',
        whatPythonDoes:
          'Python associates the integer 12 with the identifier available_docks.',
        tryIt: 'Rename the variable to total_docks.',
      },
      {
        title: 'Input returns text',
        code: 'name = input("Name: ")\nprint("Hello, " + name)',
        explanation:
          'input() returns the entered text. The output depends on what the user types.',
        whatPythonDoes:
          'Python displays the prompt, waits for input, stores the entered text, and then builds the greeting.',
        tryIt: 'Enter a different name and observe the greeting.',
      },
      {
        title: 'Convert text to an integer',
        code: 'age_text = "25"\nage = int(age_text)\nprint(age + 5)',
        explanation:
          'int() converts valid integer text into an integer value.',
        expectedOutput: '30',
        whatPythonDoes:
          'Python converts "25" into 25, adds 5, and displays 30.',
        tryIt: 'Change the text to "40".',
      },
      {
        title: 'Represent no value',
        code: 'destination = None\nprint(destination is None)',
        explanation:
          'None represents the absence of a value. It is not the same as an empty string.',
        expectedOutput: 'True',
        whatPythonDoes:
          'Python checks whether destination refers to None.',
        tryIt: 'Change None to "Harbor" and predict the result.',
      },
      {
        title: 'A None check',
        code: 'status = None\nif status is None:\n    print("Status not set")',
        explanation:
          'The condition checks specifically for None before performing the action.',
        expectedOutput: 'Status not set',
        whatPythonDoes:
          'Python evaluates the identity comparison and executes the indented statement.',
        tryIt: 'Assign "open" to status and run it again.',
      },
    ],
    exercises: [
      {
        title: 'Write a valid block',
        prompt:
          'Create a Boolean variable named is_ready with the value True. Use an if statement to print exactly Ready when the condition is true.',
        hint:
          'Remember the colon after the if condition and indent the print statement.',
        expected: 'Ready',
        starterCode:
          'is_ready = True\n\n# Write your if block below\n',
        points: 10,
        guidedHints: [
          'Start with if is_ready:',
          'The line inside the block must be indented.',
          'Print the exact word Ready.',
        ],
        solution:
          'is_ready = True\n\nif is_ready:\n    print("Ready")',
        correctExplanation:
          'Correct. The condition is true, so Python executes the indented statement.',
        incorrectExplanation:
          'Check the colon, indentation, variable name, and exact output.',
      },
      {
        title: 'Use a comment and a variable',
        prompt:
          'Write a comment explaining that you are displaying a vessel name. Create vessel_name with the value "Aurora" and print it.',
        hint:
          'Comments begin with #. The variable should contain a string.',
        expected: 'Aurora',
        starterCode: '# Add your explanation\n',
        points: 10,
        guidedHints: [
          'Write a comment beginning with #.',
          'Assign "Aurora" to vessel_name.',
          'Print vessel_name.',
        ],
        solution:
          '# Display the vessel name\nvessel_name = "Aurora"\nprint(vessel_name)',
        correctExplanation:
          'Correct. The comment documents the code and the variable stores the vessel name.',
        incorrectExplanation:
          'Make sure the comment begins with # and that the program prints the variable value.',
      },
      {
        title: 'Convert text into a number',
        prompt:
          'The string "18" is stored in age_text. Convert it to an integer, add 2, and print the result.',
        hint:
          'Use int(age_text) before adding 2.',
        expected: '20',
        starterCode:
          'age_text = "18"\n# Convert and calculate\n',
        points: 10,
        guidedHints: [
          'Create a variable for the converted integer.',
          'Use int() to convert the text.',
          'Add 2 and print the result.',
        ],
        solution:
          'age_text = "18"\nage = int(age_text)\nprint(age + 2)',
        correctExplanation:
          'Correct. The string is converted into an integer before arithmetic is performed.',
        incorrectExplanation:
          'Check that you converted age_text with int() before adding 2.',
      },
      {
        title: 'Check for an absent value',
        prompt:
          'Create result with the value None. Use an if statement to print exactly No result when result is None.',
        hint:
          'Use the identity comparison: result is None.',
        expected: 'No result',
        starterCode:
          'result = None\n\n# Check the value\n',
        points: 10,
        guidedHints: [
          'Use if result is None:',
          'Add a colon.',
          'Indent the print statement.',
        ],
        solution:
          'result = None\n\nif result is None:\n    print("No result")',
        correctExplanation:
          'Correct. The program recognises the absence of a value and displays the message.',
        incorrectExplanation:
          'Use None without quotation marks and compare with is None.',
      },
    ],
    quizzes: [
      {
        question: 'What does indentation do in Python?',
        options: [
          'Defines which statements belong to a block',
          'Automatically converts values to strings',
          'Creates a comment',
          'Renames variables',
        ],
        correct: 0,
        explanation:
          'Indentation is part of Python syntax and determines block structure.',
      },
      {
        question: 'Which is a valid identifier?',
        options: [
          '2dock',
          'dock status',
          'dock_status',
          'class',
        ],
        correct: 2,
        explanation:
          'dock_status uses valid identifier characters. The other choices begin with a digit, contain a space, or use a reserved keyword.',
      },
      {
        question: 'What type of value does input() return?',
        options: ['int', 'str', 'bool', 'None'],
        correct: 1,
        explanation:
          'input() returns the entered data as a string, even when the user types digits.',
      },
      {
        question: 'What does int("18") produce?',
        options: ['The string "18"', 'The integer 18', 'The float 18.0', 'The Boolean True'],
        correct: 1,
        explanation:
          'int() converts valid integer text into an integer.',
      },
      {
        question: 'Which check is the correct way to test for None?',
        options: [
          'result = None',
          'result == "None"',
          'result is None',
          'result == False',
        ],
        correct: 2,
        explanation:
          'The conventional and recommended check for None is an identity comparison using is None.',
      },
    ],
    reference: {
      title: 'Speaking Python Clearly — Quick Reference',
      introduction:
        'Use this reference to check Python syntax, indentation, identifiers, input, conversion, and None.',
      entries: [
        {
          title: 'Comment',
          description: 'Write a note that Python ignores during execution.',
          syntax: '# comment',
          example: '# Display the status',
        },
        {
          title: 'Conditional block',
          description: 'Start a block with a condition and a colon.',
          syntax: 'if condition:\n    statement',
          example: 'if ready:\n    print("Ready")',
        },
        {
          title: 'Read input',
          description: 'Receive text from the user.',
          syntax: 'name = input("Prompt: ")',
          example: 'name = input("Name: ")',
        },
        {
          title: 'Convert to integer',
          description: 'Convert valid integer text into an int.',
          syntax: 'int(value)',
          example: 'age = int("25")',
        },
        {
          title: 'Convert to float',
          description: 'Convert valid numeric text into a float.',
          syntax: 'float(value)',
          example: 'temperature = float("28.5")',
        },
        {
          title: 'Check for None',
          description: 'Check whether a value is the None singleton.',
          syntax: 'value is None',
          example: 'print(result is None)',
          expectedOutput: 'True',
        },
      ],
      quickRules: [
        'A colon begins an indented block.',
        'Use consistent indentation, commonly four spaces.',
        'Identifiers cannot contain spaces.',
        'Identifiers cannot begin with a digit.',
        'Python keywords cannot be used as ordinary variable names.',
        'input() returns a string.',
        'Convert input before doing numeric calculations.',
        'Use is None to check for None.',
      ],
      relatedLessons: [2, 4, 10, 12, 17],
    },
  },

  // ---------------------------------------------------------------------------
  // LESSON 4 — MAKING EXPRESSIONS WORK
  // ---------------------------------------------------------------------------
  4: {
    opening:
      'A program becomes useful when it can calculate and compare information. A harbor system might calculate how many spaces remain, decide whether a vessel is too large, or check whether two conditions are both true. Operators are the symbols and words that make these actions possible. In this lesson, you will learn arithmetic, comparison, and logical operators, then discover how Python decides which part of an expression to evaluate first.',
    learningObjectives: [
      'Use arithmetic operators to calculate values.',
      'Understand division, floor division, and modulo.',
      'Use comparison operators to produce Boolean values.',
      'Combine conditions with and, or, and not.',
      'Understand operator precedence.',
      'Use parentheses to make expressions clearer.',
      'Distinguish an expression from the value it produces.',
    ],
    prerequisites: [
      'Understand integers, floats, Booleans, and variables.',
      'Know how to display a result with print().',
    ],
    keyTerms: [
      {
        term: 'Operator',
        meaning:
          'A symbol or keyword that performs an operation on one or more values.',
        example: '10 + 5',
      },
      {
        term: 'Operand',
        meaning:
          'A value that an operator acts on.',
        example: '10 and 5 in 10 + 5',
      },
      {
        term: 'Arithmetic',
        meaning:
          'Mathematical operations such as addition, subtraction, multiplication, and division.',
        example: '12 * 3',
      },
      {
        term: 'Comparison',
        meaning:
          'An operation that checks a relationship between values and produces True or False.',
        example: 'age >= 18',
      },
      {
        term: 'Boolean logic',
        meaning:
          'Combining or reversing truth values using and, or, and not.',
        example: 'is_open and has_space',
      },
      {
        term: 'Precedence',
        meaning:
          'The rules that determine which operations are evaluated first.',
        example: '2 + 3 * 4',
      },
      {
        term: 'Modulo',
        meaning:
          'The remainder left after division, calculated with %.',
        example: '10 % 3',
      },
      {
        term: 'Floor division',
        meaning:
          'Division using //, which rounds the quotient down to the nearest integer value.',
        example: '10 // 3',
      },
    ],
    guidedSteps: [
      {
        number: 1,
        title: 'Add and subtract',
        instruction:
          'Use + to add and - to subtract. Store the results in variables.',
        code: 'capacity = 12\noccupied = 7\navailable = capacity - occupied\nprint(available)',
        explanation:
          'Python retrieves the two integer values, subtracts occupied from capacity, and stores the result in available.',
        expectedOutput: '5',
        whyItMatters:
          'Arithmetic operators let programs calculate from changing data.',
        checkpoint:
          'What happens to available if occupied changes to 9?',
      },
      {
        number: 2,
        title: 'Multiply and divide',
        instruction:
          'Compare multiplication with true division.',
        code: 'print(6 * 4)\nprint(20 / 5)',
        explanation:
          'The multiplication result is 24. The / operator performs true division and returns a float, even when the result is mathematically whole.',
        expectedOutput: '24\n4.0',
        whyItMatters:
          'Different arithmetic operators have different behaviours and result types.',
        checkpoint:
          'Why does the division result display as 4.0?',
      },
      {
        number: 3,
        title: 'Use floor division and modulo',
        instruction:
          'Calculate the whole-number quotient and the remainder.',
        code: 'print(10 // 3)\nprint(10 % 3)',
        explanation:
          '10 divided by 3 has a quotient of 3 with a remainder of 1. // returns the floor-divided result, while % returns the remainder.',
        expectedOutput: '3\n1',
        whyItMatters:
          'These operators are useful for grouping, cycles, and checking divisibility.',
        checkpoint:
          'Which operator gives the remainder?',
      },
      {
        number: 4,
        title: 'Compare values',
        instruction:
          'Use comparison operators and observe the Boolean results.',
        code: 'capacity = 12\nprint(capacity > 10)\nprint(capacity == 12)\nprint(capacity < 5)',
        explanation:
          'Each comparison checks a relationship and produces either True or False.',
        expectedOutput: 'True\nTrue\nFalse',
        whyItMatters:
          'Comparisons allow a program to make decisions based on data.',
        checkpoint:
          'Why does the final comparison produce False?',
      },
      {
        number: 5,
        title: 'Combine conditions with and',
        instruction:
          'Check whether both conditions are true.',
        code: 'is_open = True\nhas_space = True\nprint(is_open and has_space)',
        explanation:
          'and produces True only when both operands are truthy Boolean values. Here both are True.',
        expectedOutput: 'True',
        whyItMatters:
          'Real decisions often depend on more than one condition.',
        checkpoint:
          'What happens if has_space becomes False?',
      },
      {
        number: 6,
        title: 'Combine conditions with or',
        instruction:
          'Check whether at least one condition is true.',
        code: 'is_member = False\nhas_pass = True\nprint(is_member or has_pass)',
        explanation:
          'or produces True when at least one operand is true.',
        expectedOutput: 'True',
        whyItMatters:
          'or is useful when multiple different conditions can allow an action.',
        checkpoint:
          'Would the result still be True if both values were False?',
      },
      {
        number: 7,
        title: 'Reverse a truth value',
        instruction:
          'Use not to reverse a Boolean value.',
        code: 'is_closed = False\nprint(not is_closed)',
        explanation:
          'not reverses the truth value. not False evaluates to True.',
        expectedOutput: 'True',
        whyItMatters:
          'Negation lets you express the opposite of a condition.',
        checkpoint:
          'What would not True produce?',
      },
      {
        number: 8,
        title: 'Understand precedence',
        instruction:
          'Predict the result before running the expression.',
        code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)',
        explanation:
          'Multiplication happens before addition in the first expression. Parentheses force the addition to happen first in the second expression.',
        expectedOutput: '14\n20',
        whyItMatters:
          'Precedence affects the meaning of an expression. Parentheses make your intention explicit.',
        checkpoint:
          'Which expression calculates 2 + 3 before multiplying?',
      },
    ],
    examples: [
      {
        title: 'Addition',
        code: 'print(12 + 8)',
        explanation: 'The + operator adds two numeric operands.',
        expectedOutput: '20',
        whatPythonDoes: 'Python evaluates the addition and displays the result.',
        tryIt: 'Change 12 to 20.',
      },
      {
        title: 'Subtraction',
        code: 'print(20 - 7)',
        explanation: 'The - operator subtracts the right operand from the left.',
        expectedOutput: '13',
        whatPythonDoes: 'Python evaluates 20 - 7 and produces 13.',
        tryIt: 'Reverse the operands and compare the result.',
      },
      {
        title: 'Multiplication',
        code: 'print(6 * 7)',
        explanation: 'The * operator multiplies two numeric values.',
        expectedOutput: '42',
        whatPythonDoes: 'Python multiplies 6 by 7.',
        tryIt: 'Try 8 * 9.',
      },
      {
        title: 'True division',
        code: 'print(9 / 2)',
        explanation:
          'The / operator performs true division and returns a floating-point result.',
        expectedOutput: '4.5',
        whatPythonDoes: 'Python divides 9 by 2.',
        tryIt: 'Try 10 / 4.',
      },
      {
        title: 'Floor division',
        code: 'print(10 // 3)',
        explanation:
          'The // operator performs floor division. For positive numbers, it gives the whole-number quotient rounded down.',
        expectedOutput: '3',
        whatPythonDoes:
          'Python divides 10 by 3 and rounds the quotient down to 3.',
        tryIt: 'Try 17 // 5.',
      },
      {
        title: 'Remainder with modulo',
        code: 'print(10 % 3)',
        explanation:
          'The % operator returns the remainder after division.',
        expectedOutput: '1',
        whatPythonDoes:
          'Three fits into ten three times, leaving a remainder of one.',
        tryIt: 'Try 12 % 5.',
      },
      {
        title: 'Equality comparison',
        code: 'print(5 == 5)\nprint(5 == 8)',
        explanation:
          'The == operator checks whether two values are equal.',
        expectedOutput: 'True\nFalse',
        whatPythonDoes:
          'Python compares each pair and produces a Boolean result.',
        tryIt: 'Compare two different numbers.',
      },
      {
        title: 'Greater than and less than',
        code: 'print(8 > 3)\nprint(8 < 3)',
        explanation:
          'The > and < operators compare numeric magnitude.',
        expectedOutput: 'True\nFalse',
        whatPythonDoes:
          'Python checks whether the left value is greater or less than the right value.',
        tryIt: 'Try >= and <=.',
      },
      {
        title: 'Logical and',
        code: 'print(True and True)\nprint(True and False)',
        explanation:
          'and is true only when both operands are true.',
        expectedOutput: 'True\nFalse',
        whatPythonDoes:
          'Python evaluates the logical expression and returns a Boolean result.',
        tryIt: 'Try False and False.',
      },
      {
        title: 'Logical or',
        code: 'print(False or True)\nprint(False or False)',
        explanation:
          'or is true when at least one operand is true.',
        expectedOutput: 'True\nFalse',
        whatPythonDoes:
          'Python checks whether either operand is true.',
        tryIt: 'Try True or True.',
      },
      {
        title: 'Logical not',
        code: 'print(not True)\nprint(not False)',
        explanation:
          'not reverses a Boolean truth value.',
        expectedOutput: 'False\nTrue',
        whatPythonDoes:
          'Python evaluates the opposite truth value for each expression.',
        tryIt: 'Apply not to a comparison.',
      },
      {
        title: 'Parentheses control order',
        code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)',
        explanation:
          'Parentheses make the intended grouping explicit.',
        expectedOutput: '14\n20',
        whatPythonDoes:
          'Python follows operator precedence in the first expression and evaluates the parenthesised addition first in the second.',
        tryIt: 'Try (10 - 2) * 3.',
      },
    ],
    exercises: [
      {
        title: 'Calculate available capacity',
        prompt:
          'Create capacity = 30 and occupied = 18. Calculate the difference and print it.',
        hint: 'Subtract occupied from capacity.',
        expected: '12',
        starterCode: 'capacity = 30\noccupied = 18\n',
        points: 10,
        solution:
          'capacity = 30\noccupied = 18\nprint(capacity - occupied)',
        correctExplanation:
          'Correct. Subtracting occupied from capacity gives the remaining places.',
        incorrectExplanation:
          'Check that you subtract 18 from 30 and print the result.',
      },
      {
        title: 'Find the remainder',
        prompt:
          'Print the remainder when 23 is divided by 5.',
        hint: 'Use the modulo operator %.',
        expected: '3',
        starterCode: '# Find the remainder\n',
        points: 10,
        solution: 'print(23 % 5)',
        correctExplanation:
          'Correct. Five fits into 23 four times, leaving a remainder of 3.',
        incorrectExplanation:
          'Use % rather than / or // when you need the remainder.',
      },
      {
        title: 'Compare a temperature',
        prompt:
          'Create temperature = 31. Print True if temperature is greater than 30 by using a comparison expression.',
        hint: 'Use the > operator.',
        expected: 'True',
        starterCode: 'temperature = 31\n',
        points: 10,
        solution: 'temperature = 31\nprint(temperature > 30)',
        correctExplanation:
          'Correct. 31 is greater than 30, so the comparison produces True.',
        incorrectExplanation:
          'Use > to compare temperature with 30, then print the comparison result.',
      },
      {
        title: 'Check two requirements',
        prompt:
          'Create is_open = True and has_space = False. Print the result of checking whether both conditions are true.',
        hint: 'Use and.',
        expected: 'False',
        starterCode:
          'is_open = True\nhas_space = False\n',
        points: 10,
        solution:
          'is_open = True\nhas_space = False\nprint(is_open and has_space)',
        correctExplanation:
          'Correct. and requires both values to be true. has_space is false, so the result is false.',
        incorrectExplanation:
          'Use and, not or. Both conditions must be true for the result to be true.',
      },
      {
        title: 'Control the calculation order',
        prompt:
          'Print the result of adding 10 and 5 first, then multiplying that sum by 2. Use parentheses.',
        hint: 'Put 10 + 5 inside parentheses.',
        expected: '30',
        starterCode: '# Write the expression\n',
        points: 10,
        solution: 'print((10 + 5) * 2)',
        correctExplanation:
          'Correct. Parentheses make Python calculate 10 + 5 first, then multiply by 2.',
        incorrectExplanation:
          'The addition must be grouped inside parentheses before multiplication.',
      },
    ],
    quizzes: [
      {
        question: 'What does 17 % 5 produce?',
        options: ['2', '3', '3.4', '12'],
        correct: 0,
        explanation:
          'Five fits into 17 three times, leaving a remainder of 2.',
      },
      {
        question: 'Which operator performs floor division?',
        options: ['/', '//', '%', '**'],
        correct: 1,
        explanation:
          '// performs floor division.',
      },
      {
        question: 'What does 8 >= 8 produce?',
        options: ['False', 'True', '8', 'SyntaxError'],
        correct: 1,
        explanation:
          '>= means greater than or equal to. Eight is equal to eight, so the result is True.',
      },
      {
        question: 'When does A and B produce True?',
        options: [
          'When both A and B are true',
          'When either A or B is true',
          'Only when A is false',
          'Always',
        ],
        correct: 0,
        explanation:
          'and requires both operands to be true.',
      },
      {
        question: 'What is the result of (2 + 3) * 4?',
        options: ['14', '20', '24', '9'],
        correct: 1,
        explanation:
          'Parentheses make Python calculate 2 + 3 first. The result 5 is then multiplied by 4.',
      },
      {
        question: 'Which expression checks that a value is not equal to 10?',
        options: ['value = 10', 'value == 10', 'value != 10', 'value >= 10'],
        correct: 2,
        explanation:
          '!= is the not-equal comparison operator.',
      },
    ],
    reference: {
      title: 'Making Expressions Work — Quick Reference',
      introduction:
        'Use this reference when choosing an operator or checking the result of an expression.',
      entries: [
        {
          title: 'Addition',
          description: 'Add two values.',
          syntax: 'a + b',
          example: 'print(4 + 3)',
          expectedOutput: '7',
        },
        {
          title: 'Subtraction',
          description: 'Subtract the right value from the left.',
          syntax: 'a - b',
          example: 'print(9 - 2)',
          expectedOutput: '7',
        },
        {
          title: 'Multiplication',
          description: 'Multiply two values.',
          syntax: 'a * b',
          example: 'print(4 * 3)',
          expectedOutput: '12',
        },
        {
          title: 'True division',
          description: 'Divide and return a floating-point result.',
          syntax: 'a / b',
          example: 'print(9 / 2)',
          expectedOutput: '4.5',
        },
        {
          title: 'Floor division',
          description: 'Divide and round the quotient down.',
          syntax: 'a // b',
          example: 'print(10 // 3)',
          expectedOutput: '3',
        },
        {
          title: 'Modulo',
          description: 'Return the remainder after division.',
          syntax: 'a % b',
          example: 'print(10 % 3)',
          expectedOutput: '1',
        },
        {
          title: 'Exponentiation',
          description: 'Raise a value to a power.',
          syntax: 'a ** b',
          example: 'print(2 ** 3)',
          expectedOutput: '8',
        },
        {
          title: 'Comparison',
          description: 'Compare two values.',
          syntax: 'a == b, a != b, a > b, a < b',
          example: 'print(5 >= 5)',
          expectedOutput: 'True',
        },
        {
          title: 'Logical and',
          description: 'True only when both conditions are true.',
          syntax: 'condition_a and condition_b',
          example: 'print(True and False)',
          expectedOutput: 'False',
        },
        {
          title: 'Logical or',
          description: 'True when at least one condition is true.',
          syntax: 'condition_a or condition_b',
          example: 'print(False or True)',
          expectedOutput: 'True',
        },
        {
          title: 'Logical not',
          description: 'Reverse a truth value.',
          syntax: 'not condition',
          example: 'print(not True)',
          expectedOutput: 'False',
        },
      ],
      quickRules: [
        'Multiplication and division happen before addition and subtraction.',
        'Parentheses can make evaluation order explicit.',
        'Comparison expressions produce Boolean values.',
        'and requires both conditions to be true.',
        'or requires at least one condition to be true.',
        'not reverses a truth value.',
        'Use % when you need a remainder.',
        'Do not divide by zero.',
      ],
      relatedLessons: [2, 3, 10, 11],
    },
  },

  // ---------------------------------------------------------------------------
  // LESSON 5 — WORKING WITH TEXT
  // ---------------------------------------------------------------------------
  5: {
    opening:
      'Text is one of the most common forms of information a program handles. Names, messages, commands, filenames, search terms, and API responses are all represented as strings. Python gives you tools to inspect text, select individual characters, take slices, search for content, replace parts, change letter case, and build formatted messages. This lesson treats text as data that you can examine and transform—not just something you print.',
    learningObjectives: [
      'Understand strings as ordered sequences of characters.',
      'Create strings with single or double quotation marks.',
      'Use indexing to retrieve one character.',
      'Understand zero-based indexing.',
      'Use negative indexes to count from the end.',
      'Use slicing to retrieve part of a string.',
      'Use common string methods.',
      'Search for text with in and find().',
      'Understand that strings are immutable.',
      'Build readable output with f-strings.',
    ],
    prerequisites: [
      'Know how to use print() and variables.',
      'Understand the difference between strings and numbers.',
    ],
    keyTerms: [
      {
        term: 'String',
        meaning:
          'An immutable sequence of Unicode characters.',
        example: '"Harbor"',
      },
      {
        term: 'Character',
        meaning:
          'A single text element in a string.',
        example: '"H"',
      },
      {
        term: 'Index',
        meaning:
          'A position used to access an item in a sequence. Python indexes begin at zero.',
        example: 'name[0]',
      },
      {
        term: 'Negative index',
        meaning:
          'An index that counts backward from the end of a sequence.',
        example: 'name[-1]',
      },
      {
        term: 'Slice',
        meaning:
          'A section of a sequence selected using start and stop positions.',
        example: 'name[0:3]',
      },
      {
        term: 'Method',
        meaning:
          'An operation associated with an object and called using dot notation.',
        example: 'name.upper()',
      },
      {
        term: 'Immutable',
        meaning:
          'An object whose contents cannot be changed in place after it is created.',
        example: 'name = "Harbor"',
      },
      {
        term: 'F-string',
        meaning:
          'A formatted string that can include expressions inside curly braces.',
        example: 'f"Hello, {name}"',
      },
    ],
    guidedSteps: [
      {
        number: 1,
        title: 'Create a string',
        instruction:
          'Create a string using quotation marks and display it.',
        code: 'vessel_name = "Aurora"\nprint(vessel_name)',
        explanation:
          'The quotation marks define a string literal. The variable refers to that string value.',
        expectedOutput: 'Aurora',
        whyItMatters:
          'Strings represent text that programs need to store, inspect, and transform.',
        checkpoint:
          'Which characters tell Python that Aurora is text?',
      },
      {
        number: 2,
        title: 'Understand character positions',
        instruction:
          'Use indexes to select characters from a string.',
        code: 'name = "Harbor"\nprint(name[0])\nprint(name[1])\nprint(name[2])',
        explanation:
          'Python starts counting at index zero. H is at index 0, a is at index 1, and r is at index 2.',
        expectedOutput: 'H\na\nr',
        whyItMatters:
          'Indexes let you access one specific character in a string.',
        checkpoint:
          'What index contains the first character?',
      },
      {
        number: 3,
        title: 'Count from the end',
        instruction:
          'Use a negative index to select characters from the end of the string.',
        code: 'name = "Harbor"\nprint(name[-1])\nprint(name[-2])',
        explanation:
          'The index -1 refers to the final character. -2 refers to the character before it.',
        expectedOutput: 'r\no',
        whyItMatters:
          'Negative indexing is convenient when you need characters near the end.',
        checkpoint:
          'Which negative index selects the final character?',
      },
      {
        number: 4,
        title: 'Select a slice',
        instruction:
          'Use start and stop indexes to select part of a string.',
        code: 'name = "Harbor"\nprint(name[0:3])',
        explanation:
          'The slice includes the character at index 0 but stops before index 3. The result is Har.',
        expectedOutput: 'Har',
        whyItMatters:
          'Slicing lets you work with a section of text without manually rebuilding it.',
        checkpoint:
          'Is the stop position included in the result?',
      },
      {
        number: 5,
        title: 'Change letter case',
        instruction:
          'Use upper() and lower() to create transformed strings.',
        code: 'command = "Dock Open"\nprint(command.upper())\nprint(command.lower())',
        explanation:
          'upper() creates an uppercase version. lower() creates a lowercase version.',
        expectedOutput: 'DOCK OPEN\ndock open',
        whyItMatters:
          'Normalising letter case is useful when comparing user-entered text.',
        checkpoint:
          'Does upper() change the original string in place?',
      },
      {
        number: 6,
        title: 'Remove surrounding whitespace',
        instruction:
          'Use strip() to remove whitespace from the beginning and end.',
        code: 'command = "  dock-open  "\nprint(command.strip())',
        explanation:
          'strip() returns a new string without leading and trailing whitespace.',
        expectedOutput: 'dock-open',
        whyItMatters:
          'User input often contains accidental spaces that should be cleaned before processing.',
        checkpoint:
          'Does strip() remove spaces from the middle of a string?',
      },
      {
        number: 7,
        title: 'Replace part of a string',
        instruction:
          'Use replace() to create a string with selected text replaced.',
        code: 'status = "dock-closed"\nupdated = status.replace("closed", "open")\nprint(updated)',
        explanation:
          'replace() returns a new string where matching occurrences are replaced.',
        expectedOutput: 'dock-open',
        whyItMatters:
          'Text replacement is useful for cleaning and transforming messages.',
        checkpoint:
          'Which value is the original string and which is the transformed result?',
      },
      {
        number: 8,
        title: 'Search within a string',
        instruction:
          'Use the in operator to check whether a piece of text exists inside another string.',
        code: 'message = "Harbor systems online"\nprint("systems" in message)\nprint("offline" in message)',
        explanation:
          'The in operator produces True when the searched text occurs in the string.',
        expectedOutput: 'True\nFalse',
        whyItMatters:
          'Searching helps programs detect keywords and recognise patterns in messages.',
        checkpoint:
          'Why is the second result False?',
      },
      {
        number: 9,
        title: 'Build a formatted message',
        instruction:
          'Use an f-string to insert variable values into a message.',
        code: 'name = "Aurora"\ncrew_size = 6\nprint(f"{name} has {crew_size} crew members")',
        explanation:
          'The f before the quotation mark enables expressions inside curly braces to be evaluated and inserted into the string.',
        expectedOutput: 'Aurora has 6 crew members',
        whyItMatters:
          'F-strings make dynamic messages readable and convenient.',
        checkpoint:
          'What do the curly braces represent?',
      },
      {
        number: 10,
        title: 'Understand immutability',
        instruction:
          'Create a transformed version rather than trying to replace one character in place.',
        code: 'name = "Harbor"\nupdated_name = "M" + name[1:]\nprint(name)\nprint(updated_name)',
        explanation:
          'Strings are immutable. This example creates a new string and assigns it to a different variable instead of changing the original string.',
        expectedOutput: 'Harbor\nMarbor',
        whyItMatters:
          'Understanding immutability helps you avoid errors when transforming text.',
        checkpoint:
          'Why does name still contain Harbor?',
      },
    ],
    examples: [
      {
        title: 'A simple string',
        code: 'message = "Harbor ready"\nprint(message)',
        explanation:
          'The variable message refers to a string containing the text Harbor ready.',
        expectedOutput: 'Harbor ready',
        whatPythonDoes:
          'Python creates the string, associates it with message, and displays the value.',
        tryIt: 'Change the message without changing the variable name.',
      },
      {
        title: 'Single and double quotes',
        code: 'first = "Python"\nsecond = \'Practice\'\nprint(first)\nprint(second)',
        explanation:
          'Python supports both single and double quotation marks for string literals. Match the opening and closing quote.',
        expectedOutput: 'Python\nPractice',
        whatPythonDoes:
          'Python parses both string literals and assigns them to their respective variables.',
        tryIt: 'Change one string to use the other quote style.',
      },
      {
        title: 'Access the first character',
        code: 'name = "Harbor"\nprint(name[0])',
        explanation:
          'The first character is at index zero.',
        expectedOutput: 'H',
        whatPythonDoes:
          'Python retrieves the character at index 0.',
        tryIt: 'Try name[1] and name[5].',
      },
      {
        title: 'Access the final character',
        code: 'name = "Harbor"\nprint(name[-1])',
        explanation:
          'Negative index -1 selects the final character.',
        expectedOutput: 'r',
        whatPythonDoes:
          'Python counts backward from the end of the string.',
        tryIt: 'Try name[-2].',
      },
      {
        title: 'Take a slice',
        code: 'name = "Harbor"\nprint(name[1:4])',
        explanation:
          'The slice starts at index 1 and stops before index 4.',
        expectedOutput: 'arb',
        whatPythonDoes:
          'Python creates a new string from the selected range of characters.',
        tryIt: 'Try name[0:3].',
      },
      {
        title: 'Convert to uppercase',
        code: 'command = "dock open"\nprint(command.upper())',
        explanation:
          'upper() returns a version of the string with uppercase letters.',
        expectedOutput: 'DOCK OPEN',
        whatPythonDoes:
          'Python calls the upper method on the string object.',
        tryIt: 'Try lower() instead.',
      },
      {
        title: 'Clean surrounding spaces',
        code: 'name = "  Aurora  "\nprint(name.strip())',
        explanation:
          'strip() removes whitespace from the beginning and end of the string.',
        expectedOutput: 'Aurora',
        whatPythonDoes:
          'Python creates a trimmed string and passes it to print().',
        tryIt: 'Add spaces inside the word and observe what remains.',
      },
      {
        title: 'Replace text',
        code: 'status = "dock-closed"\nprint(status.replace("closed", "open"))',
        explanation:
          'replace() returns a new string with the selected text replaced.',
        expectedOutput: 'dock-open',
        whatPythonDoes:
          'Python finds the matching substring and builds a transformed string.',
        tryIt: 'Replace dock with harbor.',
      },
      {
        title: 'Check whether text exists',
        code: 'message = "Harbor systems online"\nprint("online" in message)',
        explanation:
          'The in operator checks whether a substring occurs in another string. The comparison is case-sensitive.',
        expectedOutput: 'True',
        whatPythonDoes:
          'Python searches the string for the exact lowercase sequence online.',
        tryIt: 'Search for Online with a capital O.',
      },
      {
        title: 'Find a position',
        code: 'message = "Harbor systems online"\nprint(message.find("systems"))',
        explanation:
          'find() returns the index where the first matching substring begins. It returns -1 when the substring is not found.',
        expectedOutput: '7',
        whatPythonDoes:
          'Python searches for systems and returns the starting index.',
        tryIt: 'Search for offline.',
      },
      {
        title: 'Build a message with an f-string',
        code: 'name = "Aurora"\ncrew_size = 6\nprint(f"{name}: {crew_size} crew")',
        explanation:
          'An f-string inserts values and expressions inside curly braces.',
        expectedOutput: 'Aurora: 6 crew',
        whatPythonDoes:
          'Python evaluates the expressions inside the braces and formats them into the string.',
        tryIt: 'Add another variable to the message.',
      },
      {
        title: 'Measure a string',
        code: 'name = "Harbor"\nprint(len(name))',
        explanation:
          'len() returns the number of characters in the string.',
        expectedOutput: '6',
        whatPythonDoes:
          'Python calculates the length of the string.',
        tryIt: 'Add a space to the string and check the length.',
      },
    ],
    exercises: [
      {
        title: 'Print the first character',
        prompt:
          'Create name = "Python". Print only the first character using indexing.',
        hint:
          'The first character of a string is at index 0.',
        expected: 'P',
        starterCode: 'name = "Python"\n# Print the first character\n',
        points: 10,
        guidedHints: [
          'Use square brackets after the variable name.',
          'Use index 0.',
          'Print the indexed result.',
        ],
        solution: 'name = "Python"\nprint(name[0])',
        correctExplanation:
          'Correct. Python uses zero-based indexing, so index 0 selects P.',
        incorrectExplanation:
          'Check that you use square brackets and index 0.',
      },
      {
        title: 'Select a slice',
        prompt:
          'Create word = "Harbor". Print the first three characters using slicing.',
        hint:
          'The slice starts at 0 and stops before 3.',
        expected: 'Har',
        starterCode: 'word = "Harbor"\n# Print the slice\n',
        points: 10,
        guidedHints: [
          'Use square brackets.',
          'Use a colon between the start and stop indexes.',
          'Remember that the stop index is excluded.',
        ],
        solution: 'word = "Harbor"\nprint(word[0:3])',
        correctExplanation:
          'Correct. The slice includes indexes 0, 1, and 2.',
        incorrectExplanation:
          'The stop position is exclusive. Use word[0:3] to select the first three characters.',
      },
      {
        title: 'Normalise a command',
        prompt:
          'Create command = "Dock Open". Print the command in lowercase.',
        hint:
          'Use the lower() string method.',
        expected: 'dock open',
        starterCode: 'command = "Dock Open"\n# Convert to lowercase\n',
        points: 10,
        guidedHints: [
          'Call a method on command using dot notation.',
          'The method name is lower.',
          'Remember the parentheses after the method name.',
        ],
        solution:
          'command = "Dock Open"\nprint(command.lower())',
        correctExplanation:
          'Correct. lower() returns a lowercase version of the string.',
        incorrectExplanation:
          'Call command.lower() and print the returned string.',
      },
      {
        title: 'Clean user-style text',
        prompt:
          'Create raw_name = "  Aurora  ". Remove the surrounding spaces and print the cleaned value.',
        hint:
          'Use strip().',
        expected: 'Aurora',
        starterCode: 'raw_name = "  Aurora  "\n# Clean and print the name\n',
        points: 10,
        guidedHints: [
          'Call strip() on raw_name.',
          'The method returns a new string.',
          'Print the returned string.',
        ],
        solution:
          'raw_name = "  Aurora  "\nprint(raw_name.strip())',
        correctExplanation:
          'Correct. strip() removes leading and trailing whitespace.',
        incorrectExplanation:
          'Use strip() with parentheses and print its result.',
      },
      {
        title: 'Create a formatted status',
        prompt:
          'Create vessel = "Aurora" and status = "ready". Use an f-string to print exactly: Aurora is ready',
        hint:
          'Begin the string with f and put each variable name inside curly braces.',
        expected: 'Aurora is ready',
        starterCode:
          'vessel = "Aurora"\nstatus = "ready"\n# Build the message\n',
        points: 10,
        guidedHints: [
          'Use print().',
          'Put f before the opening quotation mark.',
          'Insert {vessel} and {status} in the message.',
        ],
        solution:
          'vessel = "Aurora"\nstatus = "ready"\nprint(f"{vessel} is {status}")',
        correctExplanation:
          'Correct. The f-string inserts both variable values into the message.',
        incorrectExplanation:
          'Check the f prefix and make sure both variable names are inside curly braces.',
      },
      {
        title: 'Search a message',
        prompt:
          'Create message = "Harbor systems online". Print True if the word systems appears in the message.',
        hint:
          'Use the in operator.',
        expected: 'True',
        starterCode:
          'message = "Harbor systems online"\n# Check for systems\n',
        points: 10,
        guidedHints: [
          'Put the searched text in quotation marks.',
          'Use in between the text and message.',
          'Print the resulting Boolean value.',
        ],
        solution:
          'message = "Harbor systems online"\nprint("systems" in message)',
        correctExplanation:
          'Correct. The exact substring systems appears in the message.',
        incorrectExplanation:
          'Use the in operator to check whether the exact text appears in the string.',
      },
    ],
    quizzes: [
      {
        question: 'What is the first index in a Python string?',
        options: ['0', '1', '-1', 'The string length'],
        correct: 0,
        explanation:
          'Python sequences use zero-based indexing. The first character is at index 0.',
      },
      {
        question: 'What does name[-1] select?',
        options: [
          'The first character',
          'The second character',
          'The final character',
          'The entire string',
        ],
        correct: 2,
        explanation:
          'Negative index -1 selects the final character.',
      },
      {
        question: 'What does "Harbor"[0:3] produce?',
        options: ['Har', 'Harb', 'arbor', 'Harbor'],
        correct: 0,
        explanation:
          'The slice includes indexes 0, 1, and 2, and stops before index 3.',
      },
      {
        question: 'Which method returns a lowercase version of a string?',
        options: ['upper()', 'lower()', 'strip()', 'replace()'],
        correct: 1,
        explanation:
          'lower() returns a lowercase version of the string.',
      },
      {
        question: 'What does len("Python") return?',
        options: ['5', '6', '7', '"Python"'],
        correct: 1,
        explanation:
          'Python contains six characters, so len() returns 6.',
      },
      {
        question: 'What does "sys" in "systems" evaluate to?',
        options: ['True', 'False', 'None', 'A string index'],
        correct: 0,
        explanation:
          'The substring sys occurs at the beginning of systems, so the membership test is true.',
      },
      {
        question: 'Why does name remain unchanged after name.upper()?',
        options: [
          'Strings are immutable',
          'upper() only works on numbers',
          'Python ignores uppercase letters',
          'The method deletes the variable',
        ],
        correct: 0,
        explanation:
          'Strings are immutable. upper() returns a new string rather than modifying the original string in place.',
      },
      {
        question: 'What is the purpose of an f-string?',
        options: [
          'To insert values and expressions into formatted text',
          'To convert every string into a float',
          'To remove all spaces',
          'To access a string by index',
        ],
        correct: 0,
        explanation:
          'F-strings allow expressions inside curly braces to be evaluated and inserted into a string.',
      },
    ],
    reference: {
      title: 'Working with Text — Quick Reference',
      introduction:
        'Strings are ordered, immutable sequences of characters. Use these operations to inspect, select, search, and transform text.',
      entries: [
        {
          title: 'Create a string',
          description: 'Create a text value using matching quotation marks.',
          syntax: 'name = "text"',
          example: 'name = "Harbor"',
        },
        {
          title: 'Get a character',
          description: 'Select one character using its index.',
          syntax: 'text[index]',
          example: 'print("Harbor"[0])',
          expectedOutput: 'H',
        },
        {
          title: 'Use a negative index',
          description: 'Count backward from the end.',
          syntax: 'text[-1]',
          example: 'print("Harbor"[-1])',
          expectedOutput: 'r',
        },
        {
          title: 'Take a slice',
          description:
            'Select characters from start up to, but not including, stop.',
          syntax: 'text[start:stop]',
          example: 'print("Harbor"[0:3])',
          expectedOutput: 'Har',
        },
        {
          title: 'Measure text',
          description: 'Return the number of characters.',
          syntax: 'len(text)',
          example: 'print(len("Python"))',
          expectedOutput: '6',
        },
        {
          title: 'Uppercase',
          description: 'Return a version with uppercase letters.',
          syntax: 'text.upper()',
          example: 'print("Harbor".upper())',
          expectedOutput: 'HARBOR',
        },
        {
          title: 'Lowercase',
          description: 'Return a version with lowercase letters.',
          syntax: 'text.lower()',
          example: 'print("HARBOR".lower())',
          expectedOutput: 'harbor',
        },
        {
          title: 'Remove surrounding whitespace',
          description:
            'Remove whitespace at the beginning and end of a string.',
          syntax: 'text.strip()',
          example: 'print("  Harbor  ".strip())',
          expectedOutput: 'Harbor',
        },
        {
          title: 'Replace text',
          description: 'Return a string with matching text replaced.',
          syntax: 'text.replace(old, new)',
          example: 'print("dock-closed".replace("closed", "open"))',
          expectedOutput: 'dock-open',
        },
        {
          title: 'Search with in',
          description: 'Check whether a substring occurs in a string.',
          syntax: 'substring in text',
          example: 'print("bar" in "Harbor")',
          expectedOutput: 'True',
        },
        {
          title: 'Find a position',
          description:
            'Return the index of the first matching substring, or -1 if it is absent.',
          syntax: 'text.find(substring)',
          example: 'print("Harbor".find("bor"))',
          expectedOutput: '3',
        },
        {
          title: 'Format with an f-string',
          description: 'Insert values into a string using curly braces.',
          syntax: 'f"text {variable}"',
          example: 'name = "Mira"\nprint(f"Hello, {name}")',
          expectedOutput: 'Hello, Mira',
        },
      ],
      quickRules: [
        'String indexes begin at zero.',
        'Negative index -1 means the final character.',
        'A slice includes its start index but excludes its stop index.',
        'String methods such as upper() and strip() return new strings.',
        'Strings are immutable.',
        'String comparisons and searches are case-sensitive by default.',
        'Use an f-string when inserting variables into a message.',
        'Use len() to count characters.',
      ],
      relatedLessons: [2, 3, 6, 9, 27],
    },
  },
}
