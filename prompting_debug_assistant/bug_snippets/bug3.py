def average_scores(scores):
    """Calculate the average of a list of numeric scores."""
    total = 0
    for score in scores:
        total += score
    # Bug: raises ZeroDivisionError when scores list is empty
    return total / len(scores)


class_a = [85, 90, 78, 92]
class_b = []

print("Class A average:", average_scores(class_a))
print("Class B average:", average_scores(class_b))