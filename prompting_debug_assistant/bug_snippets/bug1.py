def get_last_n(items, n):
    """Return the last n items of a list."""
    if n <= 0:
        return []
    result = []
    # Bug: stops one index too early / skips the first element when n == len(items)
    for i in range(len(items) - n + 1, len(items)):
        result.append(items[i])
    return result


numbers = [10, 20, 30, 40, 50]
print(get_last_n(numbers, 3))
print(get_last_n(numbers, len(numbers)))