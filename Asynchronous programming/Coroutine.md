# Head first
A coroutine function in Python is defined with the `async` keyword.
```python
async def my_coroutine():
    print("Hello from coroutine")
```

# Definition
- In Python, a **coroutine** is an object representing a computation that can be paused and resumed, or, in other words, these are the type of functions that allow you to pause and resime the execution, facilitating asynchronous programming. 
- Unlike regular functions that run until completion, coroutines can yield control back to the caller mid-execution, allowing other tasks to run concurrently. 
	- Coroutines can be entered, exited, and resumed at many different points. 
- A coroutine will not run directly instead it returns a coroutine object, which you’ll need to schedule with an event loop to execute.

To execute the code in a coroutine, you need to [`await`](https://realpython.com/ref/keywords/await/) it or run it in an event loop.

# Running a coroutine
### Example -1
To run a coroutine, Python provides `asyncio.run()` which simplifies executing coroutines by setting up the event loop for you.
```python
import asyncio


async def my_coroutine():
    print("Hello from coroutine")

# Run the coroutine
asyncio.run(my_coroutine())
```

When you run this code, it prints “Hello from coroutine.” Behind the scenes, `asyncio.run()` creates an event loop, schedules `my_coroutine` in it, and then closes the loop.

### Example -2
Here’s an example of a coroutine:
```python
>>> import asyncio

>>> async def greet(name):
...     print(f"Hello, {name}!")
...     await asyncio.sleep(1)
...     print(f"How are you?")
...

>>> async def main():
...     coroutine = greet("Pythonista")
...     result = await coroutine
...

>>> asyncio.run(main())
Hello, Pythonista!
How are you?
```

In this example, `greet()` is a coroutine function that uses `asyncio.sleep()` to simulate a non-blocking task. The `main()`function calls `greet()` to create a coroutine object that you can [await](https://realpython.com/ref/keywords/await/).

### Example -3
```python
import asyncio


async def main(name):
    print(f"Hello, {name}")
    await asyncio.sleep(2)  # Pauses execution for 2 seconds
    print(f"Goodbye, {name}")

# Running the coroutine
asyncio.run(main("Alice"))
```

- `async def` declares `main()` as a coroutine
- `await asyncio.sleep(2)` paused execution in the middle of `main()` for two seconds without blocking the main thread.

### Example -4
```python
import asyncio


async def task1():
    print("Starting task 1")
    await asyncio.sleep(3)
    print("Finished task 1")

async def task2():
    print("Starting task 2")
    await asyncio.sleep(2)
    print("Finished task 2")

async def main():
    await asyncio.gather(task1(), task2())

# Running the main coroutine
asyncio.run(main())
```
- `task1` and `task2` are two independent coroutines.
- `asyncio.gather()` schedules both coroutines concurrently, allowing `task2`to complete before `task1`.

# Differences
## 1. Coroutines Vs. Threads
Coroutines offer an efficient alternative to threading for I/O-bound tasks but not CPU-bound tasks. Threads and coroutines differ significantly in implementation:
- **Coroutines** use cooperative multitasking where tasks yield control voluntarily.
- **Threads** rely on the operating system for preemptive multitasking.

### When to Use Coroutines
Use coroutines for:
- **I/O-bound tasks** like network requests, reading from files, or accessing databases.
- **Event-driven applications** where tasks depend on other asynchronous events (e.g., data fetching for web scraping).

Here’s a practical example demonstrating how to fetch data from multiple URLs concurrently using coroutines and `asyncio`.
```python
import asyncio
import aiohttp


async def fetch_url(session, url):
    async with session.get(url) as response:
        data = await response.text()
        print(f"Fetched data from {url}")
        return data

async def main():
    urls = ["https://example.com", "https://python.org", "https://openai.com"]

    async with aiohttp.ClientSession() as session:
        tasks = [fetch_url(session, url) for url in urls]
        results = await asyncio.gather(*tasks)
        print("Fetched all data")
        print(results)

# Run the main coroutine
asyncio.run(main())
```

In this example:
- `fetch_url` is a coroutine that fetches data from a URL.
- `async with` manages the lifecycle of the HTTP request, ensuring resources are cleaned up after.
- `asyncio.gather()` runs multiple `fetch_url` tasks concurrently, allowing multiple requests without waiting for each one to complete individually.

## 2. Coroutine Vs. Generators
- In Python, **coroutines** and **generators** are both types of functions that can produce values and suspend execution, but they serve different purposes and have distinct characteristics. 
- In show, the propose of generators are iterate lazily over sequences and the purpose of coroutines is manage asynchronous workflows.

### 2.1 Purpose and use cases
**Generators** are primarily used for _iterating_ through a sequence of values. They are defined with the `yield` keyword, which allows them to produce a series of values lazily (one at a time, on-demand).

**Coroutines**, on the other hand, are designed to manage _asynchronous workflows_. They allow you to pause and resume execution at certain points, making them useful for tasks like handling I/O-bound operations without blocking the main thread.

### 2.2 Definition and Syntax
**Generators** are functions defined with `yield`, which produces values lazily. When called, they return a generator object which can be iterated over using a `for` loop or `next()`.
```python
def my_generator():
    yield 1
    yield 2
    yield 3

for item in my_generator():
    print(item)
```

**Coroutines** are functions defined with `async def`, and they require an `await`statement to pause and resume at certain points. Calling a coroutine function does not start its execution but returns a coroutine object. To execute it, you must use `await` within another coroutine or run it in an event loop (e.g., with `asyncio.run()`).
```python
import asyncio


async def my_coroutine():
    print("Started coroutine")
    await asyncio.sleep(1)
    print("Resumed coroutine")

asyncio.run(my_coroutine())
```

### 2.3 Execution and Resumption
**Generators** use `yield` to produce values, suspending execution when a `yield` is reached. The `next()` function (or iteration) resumes execution right after the last `yield`.

**Coroutines** use `await` to pause execution and `yield` control back to the event loop, allowing other coroutines to run. They resume execution once the awaited task is complete.

### 2.4 Context and State
**Generators** are stateful in a simpler way, where each `yield` represents a saved state to be continued from when `next()` is called.

**Coroutines** maintain a more complex state managed by the event loop. They can be paused and resumed asynchronously, allowing the CPU to handle other tasks in the meantime.

### 2.5 Error handling and Closing
**Generators** can handle exceptions within the generator body using `try-except` and can be closed with the `.close()` method.

**Coroutines** have a broader scope of exception handling with `try-except` and can also use the `asyncio.CancelledError` exception to stop a coroutine gracefully.


## Subroutine Vs. Coroutine
**Subroutines** are the traditional functions with a single entry point and no inherent mechanism for pausing or resuming execution. They are called in a defined sequence and handle tasks with straightforward control flow.

**Coroutines** are the advanced functions with multiple entry points that can pause and resume their execution. They are useful for tasks that require asynchronous execution, complex control flows and data pipelines. They support cooperative multitasking by allowing the programmer to control when execution switches between tasks.

| Criteria          | Subroutines                                                                                     | Coroutines                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Definition        | A sequence of instructions performing a task.                                                   | A generalization of subroutines that can pause and resume execution.                               |
| Entry Points      | Single entry point.                                                                             | Multiple entry points; can pause and resume execution.                                             |
| Execution Control | Called by a main function or control structure.                                                 | These can suspend execution and be resumed later and programmer controls switching.                |
| Purpose           | Perform a specific task or computation.                                                         | Manage asynchronous operations, cooperative multitasking and complex workflows.                    |
| Calling Mechanism | Typically called by a main function or other subroutines.                                       | Invoked and controlled using `next()`, `send()`, and `close()` methods.                            |
| Data Handling     | No built-in mechanism for handling data exchanges; typically uses parameters and return values. | Can receive and process data using `yield` with `send()`.                                          |
| State Management  | No inherent mechanism to maintain state between calls.                                          | Maintains execution state between suspensions and can resume from where it left off.               |
| Usage             | These are used for modularizing code into manageable chunks.                                    | These are used for asynchronous programming, managing data pipelines and cooperative multitasking. |
| Concurrency       | Not inherently designed for concurrent execution; typically used in sequential programming.     | Supports cooperative multitasking and can work with asynchronous tasks.                            |
| Example Usage     | Helper functions, utility functions.                                                            | Data pipelines, asynchronous tasks, cooperative multitasking.                                      |
| Control Flow      | Execution follows a linear path through the code.                                               | Execution can jump back and forth between coroutines based on yield points.                        |




# Pause and resume a Coroutine
In Python, coroutines provide a way to pause and resume functions, allowing them to interact with code outside of their own scope. When using coroutines with `send`, `next`, and `close`, you create functions that can "yield" control back to the caller at specific points, wait for data to be "sent" back in, and even clean up when finished.
- **Starting and Priming**: You prime a coroutine with `next()`, running it up to the first `yield`. This readies it to accept incoming data.
- **Sending Data**: Once primed, `send(value)` lets you pass a value back into the coroutine, which resumes from its last paused `yield` and processes the new data.
- **Closing**: `close()` ends the coroutine gracefully, allowing any cleanup or final tasks.

This flow is especially useful for operations like accumulating values or maintaining state across multiple inputs, as seen in a running average calculator.
```python
def average():  
total = count = average = 0  
  
while True:  
number = yield average # Yield the current average and wait for a new number to be sent  
if not isinstance(number, int):  
break # Exit if not sent and integer value, ending the coroutine  
total += number  
count += 1  
average = total / count # Calculate new average  
  
  
co = average() # Instantiate the coroutine  
  
next(co) # Starts the coroutine up to the first yield  
  
# Send numbers to the coroutine  
print(co.send(10)) # Output: 10.0  
print(co.send(20)) # Output: 15.0  
print(co.send(30)) # Output: 20.0  
  
co.close() # Close the coroutine
```
In this example:
- `yield average`: This yields the current average and pauses the coroutine, waiting for a new value.
- `send(number)`: Sends a number into the coroutine, resuming it at the paused yield statement.
- `next(co)`: Primes the coroutine by running it until the first `yield`, setting it up to accept `send` calls.
- `close()`: Closes the coroutine, allowing it to clean up and exit gracefully.

Using coroutines allows you to handle streams or sequential inputs in a way that’s both memory-efficient and natural for real-time or event-driven data flows.



## Source and reads:
1. [Real Python - Coroutine](https://realpython.com/ref/glossary/coroutine/)
2. [How to use coroutines in Python: A beginner guide](https://medium.com/@johnidouglasmarangon/how-to-use-coroutines-in-python-a-begginer-guide-ba9cfbba12aa)
3. [Python Doc - Coroutines and Tasks](https://docs.python.org/3/library/asyncio-task.html)
	1. This is a deep reading material authored in Official Python documentation
4. [TutorialsPoint - Python Coroutines](https://www.tutorialspoint.com/python/python_coroutines.htm)
