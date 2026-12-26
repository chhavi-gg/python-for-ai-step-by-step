# A list keeps many things in order. A loop visits them one by one.
notes = [
    "The library opens at 10 and closes at 18.",
    "You can keep a book for three weeks.",
    "The reading room has 24 chairs and free wifi.",
    "Children can join the story hour on Saturday.",
    "A lost card costs 5 euros.",
]

for number, note in enumerate(notes, start=1):
    print(number, note)

print(f"That makes {len(notes)} notes.")
