import json

found = [
    "A lost card costs 5 euros.",
    "You can keep a book for three weeks.",
]


# A model can write broken JSON, or point to a note that isn't there.
def read_reply(reply):
    try:
        data = json.loads(reply)
        note = found[int(data["note"]) - 1] if int(data["note"]) > 0 else None
        return data["answer"], note
    except (ValueError, KeyError, IndexError, TypeError) as problem:
        return None, f"{type(problem).__name__}: ask again"


replies = [
    '{"answer": "A new card costs 5 euros.", "note": 1}',
    '{"answer": "It is free!", "note": 7}',
    'Sure! A new card costs 5 euros.',
]
for reply in replies:
    answer, source = read_reply(reply)
    print("reply :", reply)
    print("answer:", answer)
    print("source:", source, "\n")
