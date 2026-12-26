notes = [
    "The library opens at 10 and closes at 18.",
    "You can keep a book for three weeks.",
    "The reading room has 24 chairs and free wifi.",
    "Children can join the story hour on Saturday.",
    "A lost card costs 5 euros.",
]


# A function is a small machine: something goes in, something comes out.
def find(word):
    found = []
    for note in notes:
        if word.lower() in note.lower():
            found.append(note)
    return found


for word in ["book", "wifi", "parking"]:
    print(word, "->", find(word) or "nothing found")
