## Bug Report - bug1.py
- **Summary**: Off-by-one error in loop range when retrieving the last `n` items of a list.
- **Root Cause**: The loop started at `len(items) - n + 1` instead of `len(items) - n`, skipping the first requested element and returning `n - 1` items instead of `n`.
- **Resolution**: AI suggested changing the range to `range(len(items) - n, len(items))` and also noted `items[-n:]` as a cleaner alternative. Verified the loop fix works with no manual edits needed.
- **Lesson Learned**: Always test boundary and edge cases like `n == len(items)` and `n <= 0` when working with list indices and ranges.

## Bug Report - bug2.js
- **Summary**: Syntax error preventing the discount calculator script from running.
- **Root Cause**: The `console.log("Final price: $" + finalPrice.toFixed(2);` statement was missing its closing parenthesis `)`.
- **Resolution**: AI immediately identified the missing parenthesis and suggested adding `)` before the semicolon. Applied the AI-generated fix directly with no manual edits needed.
- **Lesson Learned**: Read syntax error messages and line numbers closely; mismatched parentheses are one of the fastest bugs to spot and fix.

## Bug Report - bug3.py
- **Summary**: Runtime `ZeroDivisionError` when computing the average of an empty list.
- **Root Cause**: The function divided `total` by `len(scores)` without checking whether `scores` was empty (`len(scores) == 0`).
- **Resolution**: AI suggested adding a guard clause `if not scores: return 0` at the top of the function (and noted `try ... except ZeroDivisionError` as an alternative). Applied the guard clause directly with no manual edits needed.
- **Lesson Learned**: Always validate inputs and handle empty collections before performing division or other operations that can raise runtime exceptions.

## Bug Report - bug4.js
- **Summary**: Logical error where every student was marked as passing regardless of score.
- **Root Cause**: The condition `if (score = 60)` used the assignment operator `=` instead of a comparison operator (`>=`), overwriting `score` with `60` (a truthy value).
- **Resolution**: AI identified the assignment vs. comparison mistake and suggested changing it to `if (score >= 60)`. Applied the AI fix directly with no manual edits needed.
- **Lesson Learned**: Double-check conditional expressions for accidental single `=` assignments, especially in languages like JavaScript that allow assignments inside `if` statements.

## Bug Report - bug5.c
- **Summary**: Truncated decimal output during division (`5 / 2` returned `2.00` instead of `2.50`).
- **Root Cause**: Because both `a` and `b` were declared as `int`, C performed integer division before assigning the result to the `float` variable.
- **Resolution**: AI suggested casting one operand to `float` (`(float)a / b`) rather than changing the function signature. Applied the cast directly with no manual edits needed.
- **Lesson Learned**: Be explicit with type casting in strongly typed languages like C when expecting floating-point results from integer operands.