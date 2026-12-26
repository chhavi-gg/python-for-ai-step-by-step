import json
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


def score(question, note):
    return sum(weight(word) for word in set(words(question)) & set(words(note)))


# This stands in for a real model, so you need no key. It repeats the best note.
# To use a real one, send the prompt to it here and return the text it writes.
def model(prompt):
    first_note = re.search(r"\[1\] (.+)", prompt)
    if not first_note:
        return json.dumps({"answer": "I don't know.", "note": 0})
    return json.dumps({"answer": first_note[1], "note": 1})


def ask(question):
    # 1. Search. Weak matches are left out, so the model isn't led astray.
    found = sorted((n for n in notes if score(question, n) > 1.5), key=lambda n: -score(question, n))[:2]
    # 2. Build the prompt.
    lines = [f"[{number}] {note}" for number, note in enumerate(found, start=1)]
    prompt = "\n".join(["Answer in JSON, with these notes only.", *lines, "QUESTION: " + question])
    # 3. Ask, then check before you trust.
    reply = json.loads(model(prompt))
    if reply["note"] > len(found):
        return "The answer has no source, so I won't show it."
    return reply["answer"]


for question in ["Is there free wifi?", "I lost my card. What now?", "Where can I park?"]:
    print("You :", question)
    print("Desk:", ask(question), "\n")
