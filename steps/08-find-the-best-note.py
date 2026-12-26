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


def weight(word):
    return math.log((len(notes) + 1) / notes_with.get(word, len(notes) + 1))


# Add the weights of all shared words. The highest score wins.
def score(question, note):
    return sum(weight(word) for word in set(words(question)) & set(words(note)))


def search(question, how_many=2):
    ranked = sorted(notes, key=lambda note: score(question, note), reverse=True)
    return [(round(score(question, note), 2), note) for note in ranked[:how_many]]


for question in ["Is there free wifi?", "I lost my card", "Can I park my car?"]:
    print(question)
    for points, note in search(question):
        print(f"   {points:.2f}  {note}")
