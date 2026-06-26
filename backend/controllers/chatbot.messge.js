import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message=async (req,res)=>{
    try {
const {text}=req.body;

if(!text?.trim()){
    return res.status(400).json({ error: "Text is required it cannot be empty" });
}

const user=await User.create({   //await till reposnse comes from database
    sender:"user",
    text
})


//Data to Train
const botResponses={
  "hello": "Hi, How I can help your Python Quries !!",
  "hi": "Hi, How I can help your Python Quries !!",
  "can we become friend": "Yes",
  "how are you": "I'm just a bot, but I'm doing great! How about you?",
  "what is your name?": "I’m ChatBot, your virtual assistant to answer your python questions.",
   "what is your name": "I’m ChatBot, your virtual assistant to answer your python questions.",
    "what is your name ?": "I’m ChatBot, your virtual assistant to answer your python questions.",
  "who made you": "I was created by developers to help answer your questions.",
  "tell me a joke": "Why don’t skeletons fight each other? They don’t have the guts!",
  "what is the time": "I can’t see a clock, but your device should know.",
  "bye": "Goodbye! Have a great day.",
  "thank you": "You’re welcome!",
  "i love you": "That’s sweet! I’m here to help you anytime.",
  "where are you from": "I live in the cloud — no rent, no bills!",
  "what can you do": "I can chat with you, answer questions, and keep you company.",

  "what is python": "Python is a high-level, interpreted programming language known for simplicity and versatility.\n• Easy to read/write due to clean syntax\n• Dynamically typed, supports OOP, functional, procedural\n• Huge ecosystem (AI, web, automation)\n• Used by Google, YouTube, Instagram",

  "what is variable": "A variable is a container for storing data values.\n• No need to declare type explicitly\n• Created when assigned\n• Example: x = 10",

"what is data types": "Data types define the type of data a variable can hold.\n• int, float, str, bool\n• list, tuple, set, dict\n• Python is dynamically typed",

"what is list": "A list is an ordered, mutable collection.\n• Allows duplicate values\n• Defined using []\n• Example: [1, 2, 3]",

"what is tuple": "A tuple is an ordered, immutable collection.\n• Cannot be modified after creation\n• Defined using ()\n• Faster than lists",

"what is dictionary": "A dictionary stores data in key-value pairs.\n• Unordered (in older versions)\n• Defined using {}\n• Example: {\"name\": \"John\"}",

"what is set": "A set is an unordered collection of unique elements.\n• No duplicates allowed\n• Defined using {}\n• Useful for mathematical operations",

"what is function": "A function is a reusable block of code.\n• Defined using def keyword\n• Can take parameters and return values\n• Improves modularity",

"what is lambda function": "A lambda function is an anonymous function.\n• Defined using lambda keyword\n• Single expression only\n• Example: lambda x: x+1",

"what is loop": "Loops are used to execute code repeatedly.\n• for loop and while loop\n• Helps automate repetitive tasks",

"what is for loop": "A for loop iterates over a sequence.\n• Works with lists, strings, ranges\n• Example: for i in range(5)",

"what is while loop": "A while loop runs until condition is true.\n• Condition checked before execution\n• Risk of infinite loop",

"what is class": "A class is a blueprint for creating objects.\n• Supports OOP concepts\n• Defined using class keyword",

"what is object": "An object is an instance of a class.\n• Contains data (attributes) and methods\n• Example: obj = MyClass()",

"what is inheritance": "Inheritance allows a class to inherit properties of another.\n• Promotes code reuse\n• Example: class Child(Parent)",

"what is encapsulation": "Encapsulation hides internal details.\n• Restricts access to variables\n• Achieved using private variables",

"what is polymorphism": "Polymorphism allows same function name with different behavior.\n• Method overriding/overloading\n• Improves flexibility",

"what is exception handling": "Exception handling manages runtime errors.\n• Uses try, except, finally\n• Prevents program crash",

"what is module": "A module is a file containing Python code.\n• Reusable functions/classes\n• Imported using import",

"what is package": "A package is a collection of modules.\n• Organized folder structure\n• Contains __init__.py",

"what is pip": "pip is Python package manager.\n• Installs libraries from PyPI\n• Example: pip install numpy",

"what is virtual environment": "A virtual environment isolates dependencies.\n• Avoids conflicts between projects\n• Created using venv",

"what is numpy": "NumPy is a library for numerical computing.\n• Supports arrays and matrices\n• Fast mathematical operations",

"what is pandas": "Pandas is used for data analysis.\n• Provides DataFrame structure\n• Used in data science",

"what is django": "Django is a high-level web framework.\n• Fast development\n• Built-in admin panel",

"what is flask": "Flask is a lightweight web framework.\n• Minimal and flexible\n• Used for small apps/APIs",

"what is list comprehension": "List comprehension provides concise way to create lists.\n• Compact syntax\n• Example: [x for x in range(5)]",

"what is decorator": "A decorator modifies function behavior.\n• Uses @ syntax\n• Common in logging/authentication",

"what is generator": "A generator yields values one at a time.\n• Uses yield keyword\n• Memory efficient",

"what is iterator": "An iterator is an object with __iter__ and __next__.\n• Used to traverse elements\n• Works with loops",

"what is recursion": "Recursion is a function calling itself.\n• Must have base condition\n• Used in algorithms",

"what is f string": "f-string is a formatted string literal.\n• Introduced in Python 3.6\n• Uses f\"{}\" syntax\n• Example: f\"Hello {name}\"",

"what is __name__": "__name__ is a special variable.\n• '__main__' when script runs directly\n• Used to control execution",

"what is __init__": "__init__ is a constructor method.\n• Initializes object\n• Runs automatically on object creation",

"what is __str__": "__str__ defines string representation.\n• Used by print()\n• Returns readable format",

"what is __repr__": "__repr__ returns official string.\n• Used for debugging\n• More detailed than __str__",

"what is method overloading": "Method overloading means same method name.\n• Different parameters\n• Not directly supported in Python",

"what is method overriding": "Method overriding redefines parent method.\n• Used in inheritance\n• Same method name",

"what is super": "super() calls parent class methods.\n• Used in inheritance\n• Avoids direct class reference",

"what is abstract class": "Abstract class cannot be instantiated.\n• Uses abc module\n• Contains abstract methods",

"what is interface": "Interface defines method structure.\n• Achieved via abstract classes\n• No direct keyword",

"what is duck typing": "Duck typing means type is based on behavior.\n• No need for explicit type\n• 'If it works, it's fine'",

"what is monkey patching": "Monkey patching modifies code at runtime.\n• Changes class/function behavior\n• Used in testing",

"what is context manager": "Context manager manages resources.\n• Uses with statement\n• Example: file handling",

"what is with statement": "with handles setup and cleanup.\n• Avoids manual close\n• Used with files",

"what is __enter__": "__enter__ starts context manager.\n• Returns resource",

"what is __exit__": "__exit__ ends context manager.\n• Handles cleanup",

"what is virtualenv": "virtualenv creates isolated environment.\n• Separate dependencies\n• Avoids conflicts",

"what is venv": "venv is built-in virtual environment tool.\n• Lightweight\n• Python standard",

"what is pycache": "__pycache__ stores compiled files.\n• Improves performance\n• Contains .pyc files",

"what is pyc file": ".pyc is compiled Python bytecode.\n• Faster execution\n• Stored in __pycache__",

"what is shebang": "Shebang defines interpreter path.\n• Used in scripts\n• Example: #!/usr/bin/python",

"what is repl": "REPL is interactive shell.\n• Read-Eval-Print Loop\n• Used for quick testing",

"what is pip freeze": "pip freeze lists installed packages.\n• Used for requirements.txt",

"what is requirements.txt": "File listing dependencies.\n• Used for project setup\n• Installed via pip",

"what is wheel": "Wheel is built package format.\n• Faster installation\n• .whl extension",

"what is setuptools": "setuptools builds Python packages.\n• Used for distribution",

"what is setup.py": "setup.py defines package config.\n• Used for packaging\n• Contains metadata",

"what is namespace": "Namespace maps names to objects.\n• Avoids conflicts\n• Example: global/local",

"what is scope": "Scope defines variable visibility.\n• Local, global, built-in",

"what is closure": "Closure is nested function.\n• Remembers outer variables\n• Used in decorators",

"what is higher order function": "Function that takes/returns functions.\n• Example: map, filter",

"what is partial function": "Partial fixes some arguments.\n• From functools\n• Simplifies functions",

"what is coroutine": "Coroutine is async function.\n• Uses async/await\n• Non-blocking",

"what is async": "async defines asynchronous function.\n• Works with await",

"what is await": "await pauses execution.\n• Waits for async result",

"what is event loop": "Event loop runs async tasks.\n• Core of asyncio",

"what is asyncio": "asyncio handles async programming.\n• Non-blocking IO\n• Uses event loop",

"what is threading lock": "Lock prevents race condition.\n• Ensures thread safety",

"what is semaphore": "Semaphore controls resource access.\n• Limits concurrent threads",

"what is deadlock": "Deadlock occurs when threads block each other.\n• No progress possible",

"what is race condition": "Race condition occurs when threads conflict.\n• Leads to unpredictable output",

"what is logging": "Logging tracks program events.\n• Debugging and monitoring\n• Uses logging module",

"what is pdb": "pdb is Python debugger.\n• Step-by-step execution\n• Used for debugging",

"what is unittest": "unittest is testing framework.\n• Unit testing\n• Built-in module",

"what is pytest": "pytest is advanced testing tool.\n• Simple syntax\n• Popular framework",

"what is mocking": "Mocking simulates objects.\n• Used in testing\n• Isolates dependencies",

"what is dependency injection": "DI provides dependencies externally.\n• Improves modularity\n• Used in testing",

"what is orm": "ORM maps objects to database.\n• Example: SQLAlchemy\n• Simplifies DB operations",

"what is sqlalchemy": "SQLAlchemy is ORM library.\n• Database interaction\n• Supports multiple DBs",

"what is migration": "Migration manages DB schema changes.\n• Version control for DB",

"what is alembic": "Alembic handles migrations.\n• Works with SQLAlchemy",

"what is celery": "Celery handles background tasks.\n• Async job queue\n• Used in web apps",

"what is redis": "Redis is in-memory database.\n• Used for caching\n• Works with Celery",

"what is websocket": "WebSocket enables real-time communication.\n• Full duplex connection",

"what is rest api": "REST API uses HTTP methods.\n• CRUD operations\n• JSON format",

"what is serialization": "Serialization converts object to format.\n• JSON, XML\n• For storage/transfer",

"what is deserialization": "Deserialization converts back to object.\n• Reverse of serialization",

"what is hashing": "Hashing converts data to fixed value.\n• Used in security\n• Example: SHA",

"what is encryption": "Encryption secures data.\n• Converts to unreadable form\n• Requires key",

"what is environment variable": "Environment variable stores config.\n• Used for secrets\n• Access via os module",

"what is os module": "os module interacts with OS.\n• File, path, environment",

"what is sys module": "sys module accesses system info.\n• Arguments, exit, path",

"what is pathlib": "pathlib handles file paths.\n• Object-oriented\n• Better than os.path",

"what is shutil": "shutil handles file operations.\n• Copy, move, delete",

"what is glob": "glob finds files using pattern.\n• Example: *.txt",

"what is regex": "Regex matches patterns in text.\n• Uses re module\n• Powerful text processing",

"what is datetime module": "datetime handles date/time.\n• Formatting and calculations",

"what is time module": "time provides time functions.\n• Sleep, timestamp",

"what is random module": "random generates random values.\n• Numbers, choices",

"what is math module": "math provides mathematical functions.\n• sqrt, factorial, etc",

"what is statistics module": "statistics handles data analysis.\n• Mean, median, mode"
}

// Normalize user input and get bot response
const normalizedText = text.toLowerCase().trim(); // Normalize the user input for better matching

const botResponse = botResponses[normalizedText] || "Sorry, I don't understand that yet."; // Get the bot response based on the user input, or a default message if not found

const bot = await Bot.create({
    text: botResponse
})

return res.status(200).json({  // Return the user message and bot response in the API response
    userMessage:user.text,
    botMessage:bot.text,
})
   } catch (error) {
    console.log("Error in Message Controller:", error);
    return res.status(500).json({error:"Internal Server Error !! "});
   }
}



//console.log("Message Controller called")