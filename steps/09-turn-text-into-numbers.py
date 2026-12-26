import math

# Real AI models turn text into a list of numbers. Close meanings get close numbers.
# A real list has hundreds of numbers. These have three, made up by hand:
#            [time, money, people]
meanings = {
    "opening hours": [0.9, 0.1, 0.1],
    "lost card fee": [0.1, 0.9, 0.2],
    "story hour":    [0.6, 0.0, 0.8],
}


# Think of each list as an arrow. Two arrows that point the same way score 1.
def alike(a, b):
    together = sum(x * y for x, y in zip(a, b))
    return together / (math.hypot(*a) * math.hypot(*b))


question = [0.8, 0.0, 0.1]  # "When can I come?"
for name, numbers in meanings.items():
    points = alike(question, numbers)
    print(f"{name:14} {points:.2f} {'#' * round(points * 20)}")
