import re

notes = [
    "The library opens at 10 and closes at 18.",
    "You can keep a book for three weeks.",
    "The reading room has 24 chairs and free wifi.",
    "Children can join the story hour on Saturday.",
    "A lost card costs 5 euros.",
]


# Computers compare letters exactly, so "Book" and "book." are different.
# Make everything small, and keep only letters and numbers.
def words(text):
    return re.findall(r"[a-z0-9]+", text.lower())


question = "How long can I keep a BOOK?"
print(words(question))

# A set keeps each word once. "&" gives the words both sets have.
for note in notes:
    shared = set(words(question)) & set(words(note))
    print(len(shared), sorted(shared), "|", note)
