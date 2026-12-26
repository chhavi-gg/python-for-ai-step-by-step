# A prompt is only text. Your program can put it together.
RULES = """Answer with the notes below and nothing else.
If the notes don't have the answer, say "I don't know".
Reply in JSON: {"answer": "...", "note": 1}"""


def build_prompt(question, found):
    lines = [f"[{number}] {note}" for number, note in enumerate(found, start=1)]
    return "\n".join([RULES, "", "NOTES", *lines, "", "QUESTION", question])


found = [
    "A lost card costs 5 euros.",
    "You can keep a book for three weeks.",
]
prompt = build_prompt("What if I lose my card?", found)
print(prompt)

# Models read and charge by tokens. In English, one is about four letters.
print(f"\nAbout {len(prompt) // 4} tokens.")
