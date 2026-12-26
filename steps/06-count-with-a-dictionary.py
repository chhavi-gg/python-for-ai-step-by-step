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


# A dictionary keeps pairs. Here: a word, and how many notes have it.
notes_with = {}
for note in notes:
    for word in set(words(note)):
        notes_with[word] = notes_with.get(word, 0) + 1

for word in ["the", "can", "a", "wifi", "book"]:
    print(f"{word:5} is in {notes_with[word]} of {len(notes)} notes")
