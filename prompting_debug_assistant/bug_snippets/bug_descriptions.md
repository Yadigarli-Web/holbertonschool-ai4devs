## Bug 1 - bug1.py
**Intended Behavior**: Return the last `n` items of a list.
**Issue Type**: Off-by-one / loop logic error.
**Notes**: The loop starts at `len(items) - n + 1`, so it skips the first item of the requested slice and fails when `n == len(items)`.

## Bug 2 - bug2.js
**Intended Behavior**: Calculate and print the final price after applying a percentage discount.
**Issue Type**: Syntax error.
**Notes**: The `console.log` statement is missing its closing parenthesis `)`, preventing the script from parsing and running.

## Bug 3 - bug3.py
**Intended Behavior**: Compute and return the average of a list of numeric scores.
**Issue Type**: Runtime exception.
**Notes**: Dividing by `len(scores)` without checking for an empty list raises a `ZeroDivisionError` when `class_b` (`[]`) is passed in.

## Bug 4 - bug4.js
**Intended Behavior**: Check whether a student's score is 60 or above and print whether they passed or failed.
**Issue Type**: Logical error.
**Notes**: The `if` condition uses the assignment operator `=` instead of a comparison operator (`>=`), so `score` is always set to `60` and everyone appears to pass.

## Bug 5 - bug5.c
**Intended Behavior**: Divide two integers and return the exact floating-point result (e.g., `5 / 2 = 2.50`).
**Issue Type**: Misuse of data types.
**Notes**: Because both `a` and `b` are `int`, C performs integer division before assigning to `float`, truncating the decimal part to `2.00`.
