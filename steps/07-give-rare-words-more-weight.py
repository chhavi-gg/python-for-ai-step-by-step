import math
import re

notes = [
    "The library opens at 10 and closes at 18.",
    "You can keep a book for three weeks.",
    "The reading room has 24 chairs and free wifi.",
    "Children can join the story hour on Saturday.",
    "A lost card costs 5 euros.",
]


def words(text):
    return re.findall(r"[a-z0-9]+", text.lower())


notes_with = {}
for note in notes:
    for word in set(words(note)):
        notes_with[word] = notes_with.get(word, 0) + 1


# "The" is everywhere, so it says little. "Wifi" is rare, so it says a lot.
def weight(word):
    return math.log((len(notes) + 1) / notes_with.get(word, len(notes) + 1))


for word in ["the", "can", "wifi", "parking"]:
    bar = "#" * round(weight(word) * 10)
    print(f"{word:8} {weight(word):.2f} {bar}")
