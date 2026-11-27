import type { CurriculumLesson, Problem } from '../../types/practice.types'



export const getLessonTrack = (number: number) => {

  if (number <= 11) return 'FOUNDATIONS'

  if (number <= 20) return 'CORE PYTHON'

  if (number <= 30) return 'PYTHON ENGINEERING'

  if (number <= 37) return 'DATA & DATABASES'

  if (number <= 42) return 'DATA SCIENCE'

  if (number <= 46) return 'DSA & ALGORITHMS'

  if (number <= 53) return 'SYSTEMS & WEB'

  return 'AI & PRODUCTION'

}



export const curriculumLessons: CurriculumLesson[] = [

  { number: 1, title: "First Contact", focus: "Discover how Python turns an idea into a precise instruction, and how syntax, values, and execution fit together.", level: "BEGINNER", problemId: undefined },

  { number: 2, title: "Giving Data a Shape", focus: "Name values, understand objects and types, and learn how Python stores and retrieves information.", level: "BEGINNER", problemId: undefined },

  { number: 3, title: "Speaking Python Clearly", focus: "Comments, indentation, keywords, identifiers, input, output, None, and the rules that make code readable.", level: "BEGINNER", problemId: undefined },

  { number: 4, title: "Making Expressions Work", focus: "Numbers, booleans, arithmetic, comparisons, assignment, logic, and evaluation order.", level: "BEGINNER", problemId: undefined },

  { number: 5, title: "Working with Text", focus: "Strings, indexing, slicing, methods, escaping, formatting, and the difference between text and data.", level: "BEGINNER", problemId: undefined },

  { number: 6, title: "Building Ordered Data", focus: "Lists, indexing, mutation, iteration, copying, nesting, and choosing the right collection.", level: "BEGINNER", problemId: undefined },

  { number: 7, title: "Fixed Collections", focus: "Tuples, unpacking, immutability, and when a fixed structure communicates intent.", level: "BEGINNER", problemId: undefined },

  { number: 8, title: "Working with Uniqueness", focus: "Sets, membership, set operations, and using uniqueness to simplify real problems.", level: "BEGINNER", problemId: undefined },

  { number: 9, title: "Connecting Keys to Values", focus: "Dictionaries, lookup, mutation, nesting, iteration, and modelling structured information.", level: "BEGINNER", problemId: undefined },

  { number: 10, title: "Teaching Code to Decide", focus: "if, elif, else, truthiness, comparisons, match, and how programs choose a path.", level: "BEGINNER", problemId: undefined },

  { number: 11, title: "Controlling Repetition", focus: "while, for, range, iteration, loop control, and reasoning about repeated execution.", level: "BEGINNER", problemId: undefined },

  { number: 12, title: "Turning Ideas into Functions", focus: "Functions, parameters, arguments, return values, defaults, scope, and reusable behaviour.", level: "INTERMEDIATE", problemId: undefined },

  { number: 13, title: "Functions with More Power", focus: "*args, **kwargs, unpacking, recursion, closures, and local versus global state.", level: "INTERMEDIATE", problemId: undefined },

  { number: 14, title: "Functions That Handle Functions", focus: "First-class functions, lambda, map, filter, reduce, callbacks, and choosing clarity over cleverness.", level: "INTERMEDIATE", problemId: undefined },

  { number: 15, title: "Growing Beyond One File", focus: "Modules, imports, packages, namespaces, and how Python finds reusable code.", level: "INTERMEDIATE", problemId: undefined },

  { number: 16, title: "Managing the Python Environment", focus: "pip, virtual environments, dependencies, requirements, package metadata, and reproducible projects.", level: "INTERMEDIATE", problemId: undefined },

  { number: 17, title: "Reading Python's Complaints", focus: "Syntax errors, NameError, TypeError, ValueError, tracebacks, and debugging from evidence.", level: "INTERMEDIATE", problemId: undefined },

  { number: 18, title: "Designing for Failure", focus: "try, except, else, finally, raising exceptions, custom exceptions, and safe recovery.", level: "INTERMEDIATE", problemId: undefined },

  { number: 19, title: "Crossing the File Boundary", focus: "Reading, writing, paths, directories, pathlib, os, encodings, and safe file workflows.", level: "INTERMEDIATE", problemId: undefined },

  { number: 20, title: "Working with Structured Data", focus: "JSON, serialization, parsing, dates, times, and moving structured information between systems.", level: "INTERMEDIATE", problemId: undefined },

  { number: 21, title: "Thinking in Objects", focus: "Classes, objects, attributes, methods, self, constructors, and the problem object design solves.", level: "HARD", problemId: undefined },

  { number: 22, title: "Building Better Objects", focus: "Properties, encapsulation, class methods, static methods, composition, and responsible object design.", level: "HARD", problemId: undefined },

  { number: 23, title: "Relationships Between Objects", focus: "Inheritance, polymorphism, abstract interfaces, overriding, and when composition is better.", level: "HARD", problemId: undefined },

  { number: 24, title: "Python's Hidden Machinery", focus: "Dunder methods, protocols, iterators, iterable objects, and how Python makes objects cooperate with syntax.", level: "HARD", problemId: undefined },

  { number: 25, title: "Generators and Lazy Work", focus: "yield, generator expressions, lazy evaluation, pipelines, and efficient streaming.", level: "HARD", problemId: undefined },

  { number: 26, title: "Context and Resource Safety", focus: "with, context managers, cleanup guarantees, custom context managers, and safe resource ownership.", level: "HARD", problemId: undefined },

  { number: 27, title: "Pattern Hunting in Text", focus: "Regular expressions, groups, matching, substitution, validation, and knowing when regex is the wrong tool.", level: "HARD", problemId: undefined },

  { number: 28, title: "Talking to Other Systems", focus: "HTTP, requests, clients, status codes, headers, payloads, retries, timeouts, and API thinking.", level: "HARD", problemId: undefined },

  { number: 29, title: "Building the Doorway", focus: "REST APIs, routes, schemas, validation, errors, authentication concepts, and clear contracts.", level: "HARD", problemId: undefined },

  { number: 30, title: "Testing What You Build", focus: "Assertions, unit tests, fixtures, edge cases, mocking concepts, test organisation, and confidence through evidence.", level: "HARD", problemId: undefined },

  { number: 31, title: "Debugging Like an Engineer", focus: "Breakpoints, tracing state, reproducing bugs, isolating causes, logging, and turning failures into information.", level: "HARD", problemId: undefined },

  { number: 32, title: "Typing the Shape of Intent", focus: "Type hints, annotations, generics, protocols, optional values, and communicating contracts.", level: "HARD", problemId: undefined },

  { number: 33, title: "Working with Databases", focus: "SQL fundamentals, tables, keys, CRUD, joins, transactions, and safe parameterised access.", level: "HARD", problemId: undefined },

  { number: 34, title: "Building with SQLite", focus: "Local relational storage, schemas, persistence, queries, and database-backed programs.", level: "HARD", problemId: undefined },

  { number: 35, title: "Working with MySQL", focus: "Server databases, relationships, queries, updates, transactions, and production-style storage.", level: "HARD", problemId: undefined },

  { number: 36, title: "Working with MongoDB", focus: "Documents, collections, queries, updates, indexes, and when document storage fits.", level: "HARD", problemId: undefined },

  { number: 37, title: "Data Access Without Chaos", focus: "SQLAlchemy concepts, connection lifecycles, transactions, and separating data access from business logic.", level: "HARD", problemId: undefined },

  { number: 38, title: "Numbers That Tell a Story", focus: "Statistics, mean, median, spread, percentiles, distributions, and evidence-based reasoning.", level: "HARD", problemId: undefined },

  { number: 39, title: "NumPy: Thinking in Arrays", focus: "Array shape, dtype, vectorised operations, indexing, broadcasting, and numerical Python's mental model.", level: "HARD", problemId: undefined },

  { number: 40, title: "Pandas: Working with Tables", focus: "Series, DataFrames, filtering, missing data, grouping, joining, reshaping, and real dataset analysis.", level: "HARD", problemId: undefined },

  { number: 41, title: "Seeing the Data", focus: "Matplotlib, axes, labels, grids, lines, bars, scatter plots, histograms, and clear visual communication.", level: "HARD", problemId: undefined },

  { number: 42, title: "From Data to Insight", focus: "Acquire, clean, transform, inspect, visualise, explain, and reproduce an analysis.", level: "HARD", problemId: undefined },

  { number: 43, title: "Algorithms and Complexity", focus: "Time and space complexity, searching, sorting, trade-offs, and predicting how solutions scale.", level: "HARD", problemId: undefined },

  { number: 44, title: "Core Data Structures", focus: "Stacks, queues, linked lists, hash tables, heaps, and the ideas behind common structures.", level: "HARD", problemId: undefined },

  { number: 45, title: "Trees and Graphs", focus: "Trees, binary trees, binary search trees, graphs, traversal, relationships, and connected information.", level: "HARD", problemId: undefined },

  { number: 46, title: "Solving Problems Systematically", focus: "Problem decomposition, invariants, recursion, backtracking, dynamic programming, and deliberate strategy.", level: "HARD", problemId: undefined },

  { number: 47, title: "Python Concurrency", focus: "Threads, processes, queues, shared work, race conditions, and choosing concurrency appropriately.", level: "HARD", problemId: undefined },

  { number: 48, title: "Async Python", focus: "async, await, asyncio, coroutines, tasks, I/O concurrency, and cancellation.", level: "HARD", problemId: undefined },

  { number: 49, title: "Performance and Memory", focus: "Profiling, bottlenecks, memory behaviour, generators, caching, and measuring before optimising.", level: "HARD", problemId: undefined },

  { number: 50, title: "Building Reliable Applications", focus: "Configuration, environment variables, logging, validation, error boundaries, security basics, and maintainable architecture.", level: "HARD", problemId: undefined },

  { number: 51, title: "Python Web Applications", focus: "Flask and Django concepts, routing, templates, forms, sessions, databases, and request-response flow.", level: "HARD", problemId: undefined },

  { number: 52, title: "Modern API Applications", focus: "FastAPI-style architecture, typed schemas, dependency patterns, authentication, and service boundaries.", level: "HARD", problemId: undefined },

  { number: 53, title: "Automation and Integration", focus: "CLI tools, scheduled work, HTTP integrations, file automation, JSON pipelines, and useful automation.", level: "HARD", problemId: undefined },

  { number: 54, title: "Machine Learning Foundations", focus: "Features, targets, train/test thinking, preprocessing, regression, classification, and meaningful metrics.", level: "HARD", problemId: undefined },

  { number: 55, title: "Choosing and Evaluating Models", focus: "Decision trees, nearest neighbours, clustering, cross-validation, confusion matrices, ROC/AUC, and model selection.", level: "HARD", problemId: undefined },

  { number: 56, title: "Packaging and Shipping", focus: "pyproject.toml, entry points, dependency boundaries, builds, releases, and reproducible delivery.", level: "HARD", problemId: undefined },

  { number: 57, title: "Security and Production Thinking", focus: "Secrets, input validation, least privilege, dependency risk, secure defaults, observability, and responsible deployment.", level: "HARD", problemId: undefined },

  { number: 58, title: "Architecture and Capstone Planning", focus: "Turn a real requirement into modules, data flow, interfaces, tests, milestones, and maintainable system design.", level: "HARD", problemId: undefined },

  { number: 59, title: "Deployment and Operations", focus: "Environment configuration, deployment strategy, health checks, monitoring, failure recovery, and operating a live Python service.", level: "HARD", problemId: undefined },

  { number: 60, title: "The Harbor Master Capstone", focus: "Design, build, test, document, deploy, and explain a complete Python system that brings the entire journey together.", level: "HARD", problemId: undefined }

]







export const makeLessonProblem = (lesson: CurriculumLesson): Problem => {

  const starterByLesson: Record<number, string> = {
    1: 'print("Hello, Harbor!")\nprint("Python is running.")',
    2: 'vessel_name = "Aurora"\ncrew_count = 8\nready = True\n\nprint(vessel_name)\nprint(type(crew_count).__name__)\nprint(type(ready).__name__)',
    3: '# Store a message, then display it clearly.\nmessage = "Harbor ready"\n\nprint(message)\nprint(None)',
    4: 'distance = 12\nspeed = 3\n\ntime = distance / speed\nprint(time)\nprint(distance > speed)',
    5: 'signal = "North Harbor"\n\nprint(signal[0])\nprint(signal[6:])\nprint(signal.upper())\nprint(f"Signal: {signal}")',
    6: 'readings = [12, 18, 15]\nreadings.append(21)\n\nfor reading in readings:\n    print(reading)',
    7: 'coordinates = (12, 8)\nx, y = coordinates\n\nprint(x)\nprint(y)\nprint(coordinates)',
    8: 'arrivals = {"Aurora", "Mira", "Aurora", "Sol"}\n\nprint(arrivals)\nprint("Mira" in arrivals)\nprint(len(arrivals))',
    9: 'vessel = {"name": "Aurora", "status": "ready"}\nvessel["crew"] = 8\n\nfor key, value in vessel.items():\n    print(key, value)',
    10: 'weather = "clear"\n\nif weather == "clear":\n    print("Departure approved")\nelif weather == "windy":\n    print("Check conditions")\nelse:\n    print("Stay at dock")',
    11: 'for berth in range(1, 4):\n    print("Checking berth", berth)\n\nremaining = 3\nwhile remaining > 0:\n    print("Remaining:", remaining)\n    remaining -= 1',
    12: 'def estimate_travel_time(distance, speed):\n    return distance / speed\n\nprint(estimate_travel_time(120, 40))',
    13: 'def create_manifest(*items, **details):\n    print(items)\n    print(details)\n\ncreate_manifest("rope", "lamp", destination="North")',
    14: 'def apply_operation(value, operation):\n    return operation(value)\n\ndouble = lambda number: number * 2\nprint(apply_operation(8, double))',
    15: 'from pathlib import Path\n\nproject_file = Path("harbor") / "manifest.py"\nprint(project_file)\nprint(project_file.suffix)',
    16: 'from pathlib import Path\n\nproject_root = Path("harbor_project")\nprint(f"Project: {project_root}")\nprint("Create an isolated environment with: python -m venv .venv")',
    17: 'value = "eight"\n\ntry:\n    crew_count = int(value)\nexcept ValueError as error:\n    print(type(error).__name__)\n    print("Crew count must be a number")',
    18: 'def safe_divide(total, count):\n    try:\n        return total / count\n    except ZeroDivisionError:\n        return None\n\nprint(safe_divide(12, 3))\nprint(safe_divide(12, 0))',
    19: 'from pathlib import Path\n\nmanifest = Path("manifest.txt")\nmanifest.write_text("rope\\nlamp\\n", encoding="utf-8")\ncontent = manifest.read_text(encoding="utf-8")\nprint(content)',
    20: 'import json\n\nrecord = {"vessel": "Aurora", "crew": 8}\npayload = json.dumps(record)\nrestored = json.loads(payload)\nprint(restored["vessel"])',
    21: 'class Vessel:\n    def __init__(self, name):\n        self.name = name\n\n    def report(self):\n        return f"{self.name} is ready"\n\nship = Vessel("Aurora")\nprint(ship.report())',
    22: 'class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @property\n    def fahrenheit(self):\n        return self.celsius * 9 / 5 + 32\n\nprint(Temperature(20).fahrenheit)',
    23: 'class Sensor:\n    def read(self):\n        raise NotImplementedError\n\nclass WeatherSensor(Sensor):\n    def read(self):\n        return "clear"\n\nprint(WeatherSensor().read())',
    24: 'class Berth:\n    def __init__(self, number):\n        self.number = number\n\n    def __str__(self):\n        return f"Berth {self.number}"\n\nprint(Berth(4))',
    25: 'def reading_stream(values):\n    for value in values:\n        yield value\n\nfor reading in reading_stream([12, 15, 18]):\n    print(reading)',
    26: 'from contextlib import contextmanager\n\n@contextmanager\ndef dock_session(name):\n    print("Opening", name)\n    try:\n        yield\n    finally:\n        print("Closing", name)\n\nwith dock_session("North"):\n    print("Checking berth")',
    27: 'import re\n\nreport = "Dock 123 is ready"\nmatch = re.search(r"\\d{3}", report)\nprint(match.group() if match else "No code found")',
    28: 'from urllib.parse import urlparse\n\nendpoint = "https://harbor.example/api/vessels"\nparsed = urlparse(endpoint)\nprint(parsed.scheme)\nprint(parsed.path)',
    29: 'def vessel_route(vessel_id):\n    if not vessel_id:\n        return {"status": 400, "error": "vessel_id required"}\n    return {"status": 200, "vessel_id": vessel_id}\n\nprint(vessel_route("A7"))',
    30: 'def calculate_capacity(occupied, limit):\n    assert occupied >= 0\n    assert limit >= occupied\n    return limit - occupied\n\nassert calculate_capacity(7, 10) == 3\nprint("Tests passed")',
    31: 'def inspect_record(record):\n    print("Inspecting:", record)\n    for key, value in record.items():\n        print(key, "=", value)\n\ninspect_record({"vessel": "Aurora", "status": "ready"})',
    32: 'def berth_label(number: int) -> str:\n    return f"Berth {number}"\n\nlabel: str = berth_label(4)\nprint(label)',
    33: 'records = [("A7", "ready"), ("B2", "offline")]\n\nfor vessel_id, status in records:\n    print(vessel_id, status)',
    34: 'import sqlite3\n\nconnection = sqlite3.connect(":memory:")\nconnection.execute("CREATE TABLE vessels (id TEXT, status TEXT)")\nconnection.execute("INSERT INTO vessels VALUES (?, ?)", ("A7", "ready"))\nprint(connection.execute("SELECT * FROM vessels").fetchall())\nconnection.close()',
    35: 'query = "SELECT vessel_id, status FROM vessels WHERE status = %s"\nparameter = ("ready",)\n\nprint(query)\nprint(parameter)\n# Pass query and parameters separately to your MySQL driver.',
    36: 'document = {"vessel_id": "A7", "status": "ready", "crew": 8}\n\nprint(document["vessel_id"])\nprint(document.get("destination", "Unassigned"))\n# A document database stores records with this document-like shape.',
    37: 'class VesselRepository:\n    def __init__(self, records):\n        self.records = records\n\n    def find(self, vessel_id):\n        return self.records.get(vessel_id)\n\nrepository = VesselRepository({"A7": {"status": "ready"}})\nprint(repository.find("A7"))',
    38: 'import statistics\n\nreadings = [12, 15, 15, 18, 20]\nprint("Mean:", statistics.mean(readings))\nprint("Median:", statistics.median(readings))\nprint("Range:", max(readings) - min(readings))',
    39: 'import numpy as np\n\nreadings = np.array([12, 15, 18, 21])\nprint(readings.shape)\nprint(readings * 2)\nprint(readings.mean())',
    40: 'import pandas as pd\n\ndata = {"vessel": ["Aurora", "Mira", "Sol"], "load": [8, 14, 6]}\ndf = pd.DataFrame(data)\nprint(df[df["load"] > 7])',
    41: 'import matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4]\nloads = [8, 11, 9, 14]\nplt.plot(days, loads, marker="o")\nplt.xlabel("Day")\nplt.ylabel("Load")\nplt.title("Daily Harbor Load")\nplt.show()',
    42: 'import pandas as pd\n\ndata = pd.DataFrame({"day": [1, 2, 3, 4], "load": [8, None, 12, 10]})\ndata["load"] = data["load"].fillna(data["load"].median())\nprint(data.describe())\nprint(data)',
    43: 'def find_vessel(vessel_ids, target):\n    for index, vessel_id in enumerate(vessel_ids):\n        if vessel_id == target:\n            return index\n    return -1\n\nprint(find_vessel(["A7", "B2", "C9"], "B2"))\n# Linear search visits at most every item: O(n).',
    44: 'stack = []\nstack.append("A7")\nstack.append("B2")\nprint("Next out:", stack.pop())\n\nfrom collections import deque\nqueue = deque(["Aurora", "Mira"])\nprint("Next served:", queue.popleft())',
    45: 'class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\nroot = Node(8, Node(3), Node(10))\nprint(root.value, root.left.value, root.right.value)',
    46: 'def factorial(number):\n    if number <= 1:\n        return 1\n    return number * factorial(number - 1)\n\nprint(factorial(5))\n# Break a problem into a smaller version with a clear base case.',
    47: 'from concurrent.futures import ThreadPoolExecutor\n\ndef inspect_dock(name):\n    return f"{name}: checked"\n\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    results = list(pool.map(inspect_dock, ["North", "East", "West"]))\n\nprint(results)',
    48: 'import asyncio\n\nasync def check_vessel(name):\n    await asyncio.sleep(0.1)\n    return f"{name}: ready"\n\nasync def main():\n    results = await asyncio.gather(check_vessel("Aurora"), check_vessel("Mira"))\n    print(results)\n\nasyncio.run(main())',
    49: 'from timeit import timeit\n\nvalues = list(range(1000))\n\nloop_time = timeit("sum(values)", globals=globals(), number=1000)\nprint(f"sum() repeated 1000 times: {loop_time:.4f}s")',
    50: 'import logging\nimport os\n\nlogging.basicConfig(level=logging.INFO)\nservice_name = os.getenv("SERVICE_NAME", "harbor-api")\nlogging.info("Starting %s", service_name)\n\n# Keep secrets in environment configuration, not source code.',
    51: 'def vessel_page(vessel_id):\n    # A web route receives a request value and returns response data.\n    return {"page": "vessel", "vessel_id": vessel_id}\n\nprint(vessel_page("A7"))',
    52: 'from dataclasses import dataclass\n\n@dataclass\nclass VesselRequest:\n    vessel_id: str\n    priority: int\n\ndef validate_request(request: VesselRequest) -> bool:\n    return bool(request.vessel_id) and 1 <= request.priority <= 5\n\nprint(validate_request(VesselRequest("A7", 3)))',
    53: 'import argparse\n\nparser = argparse.ArgumentParser(description="Inspect a harbor vessel")\nparser.add_argument("vessel_id")\n# In a script, parse command-line arguments with parser.parse_args().\nprint(parser.description)',
    54: 'from sklearn.model_selection import train_test_split\n\nfeatures = [[1], [2], [3], [4], [5], [6]]\ntarget = [2, 4, 6, 8, 10, 12]\nX_train, X_test, y_train, y_test = train_test_split(features, target, test_size=0.33, random_state=42)\nprint(len(X_train), len(X_test))',
    55: 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.metrics import accuracy_score\n\nfeatures = [[1], [2], [3], [4], [5], [6]]\ntarget = [0, 0, 0, 1, 1, 1]\nmodel = DecisionTreeClassifier(random_state=42)\nmodel.fit(features, target)\npredictions = model.predict([[2], [5]])\nprint(predictions)\nprint(accuracy_score([0, 1], predictions))',
    56: 'from pathlib import Path\n\nproject_file = Path("pyproject.toml")\nprint("Package configuration:", project_file.name)\n# Declare project metadata and dependencies in pyproject.toml.',
    57: 'def validate_vessel_id(value):\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError("A vessel ID is required")\n    return value.strip()\n\nprint(validate_vessel_id(" A7 "))\n# Never hard-code credentials or trust unvalidated input.',
    58: 'from dataclasses import dataclass\n\n@dataclass\nclass HarborPlan:\n    name: str\n    components: tuple[str, ...]\n    milestones: tuple[str, ...]\n\nplan = HarborPlan("Harbor Master", ("API", "storage", "dashboard"), ("design", "test", "release"))\nprint(plan)',
    59: 'def health_check(database_ready: bool, queue_ready: bool) -> dict[str, str]:\n    healthy = database_ready and queue_ready\n    return {"status": "ok" if healthy else "degraded"}\n\nprint(health_check(True, True))\nprint(health_check(True, False))',
    60: 'class HarborMaster:\n    def __init__(self):\n        self.vessels = {}\n\n    def register(self, vessel_id, status="ready"):\n        self.vessels[vessel_id] = status\n\n    def summary(self):\n        return {"total": len(self.vessels), "ready": sum(status == "ready" for status in self.vessels.values())}\n\nharbor = HarborMaster()\nharbor.register("A7")\nharbor.register("B2", "offline")\nprint(harbor.summary())',
  }

  const starter = starterByLesson[lesson.number] ??
    `# ${lesson.title}\n# ${lesson.focus}\n\nprint("Explore ${lesson.title}")`

  return {

    id: 1000 + lesson.number,

    title: lesson.title,

    difficulty: lesson.level === 'BEGINNER' ? 'Easy' : lesson.level === 'INTERMEDIATE' ? 'Medium' : 'Hard',

    category: lesson.focus,

    description: `Practice ${lesson.focus.toLowerCase()} in a small Harbor Console experiment.`,

    example: `Lesson ${String(lesson.number).padStart(2, '0')}\n${lesson.focus}`,

    expectedOutput: 'Your code runs successfully.',

    starterCode: starter,

    tags: [lesson.level, lesson.focus],

  }

}