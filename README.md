# Python for AI, Step by Step

Learn the Python you need for AI in twelve small steps. You start with one printed sentence and end with a helper that answers questions from your own notes, and says "I don't know" when they don't have the answer. The code runs in the page, so there is nothing to install and no key to get.

**[Start step 1](https://chhavi-gg.github.io/python-for-ai-step-by-step/)**

![Step 12: the code on the left, and what it prints on the right](docs/page.jpg)

You don't need to know any programming.

## The twelve steps

![Twelve steps, from printing a sentence to a helper that answers from your notes](docs/cover.jpg)

| Step | You learn | At the end |
|---|---|---|
| **[1. Say something](https://chhavi-gg.github.io/python-for-ai-step-by-step/#1)**<br>[Code](steps/01-say-something.py) | Variables and f-strings | Three sentences, with your own numbers inside. |
| **[2. Make a choice](https://chhavi-gg.github.io/python-for-ai-step-by-step/#2)**<br>[Code](steps/02-make-a-choice.py) | if, elif and else | The library is closed, because 18 is not less than 18. |
| **[3. Go through a list](https://chhavi-gg.github.io/python-for-ai-step-by-step/#3)**<br>[Code](steps/03-go-through-a-list.py) | Lists and loops | Five notes, each with its number. |
| **[4. Write a function](https://chhavi-gg.github.io/python-for-ai-step-by-step/#4)**<br>[Code](steps/04-write-a-function.py) | def, return and str methods | It finds “book” and “wifi”, but nothing for “parking”. |
| **[5. Cut text into words](https://chhavi-gg.github.io/python-for-ai-step-by-step/#5)**<br>[Code](steps/05-cut-text-into-words.py) | Regular expressions and sets | The book note shares four words with the question. |
| **[6. Count with a dictionary](https://chhavi-gg.github.io/python-for-ai-step-by-step/#6)**<br>[Code](steps/06-count-with-a-dictionary.py) | Dictionaries | “the” is in three notes. “wifi” is in one. |
| **[7. Give rare words more weight](https://chhavi-gg.github.io/python-for-ai-step-by-step/#7)**<br>[Code](steps/07-give-rare-words-more-weight.py) | Weights and logarithms | The bar for “wifi” is much longer than the bar for “the”. |
| **[8. Find the best note](https://chhavi-gg.github.io/python-for-ai-step-by-step/#8)**<br>[Code](steps/08-find-the-best-note.py) | Sorting by a score | The wifi and card questions find the right note. The parking one can’t. |
| **[9. Turn text into numbers](https://chhavi-gg.github.io/python-for-ai-step-by-step/#9)**<br>[Code](steps/09-turn-text-into-numbers.py) | Vectors and cosine similarity | “When can I come?” is closest to the opening hours, with no shared word. |
| **[10. Write the prompt](https://chhavi-gg.github.io/python-for-ai-step-by-step/#10)**<br>[Code](steps/10-write-the-prompt.py) | Building text for a model | The complete text a model would get, and its size. |
| **[11. Check the reply](https://chhavi-gg.github.io/python-for-ai-step-by-step/#11)**<br>[Code](steps/11-check-the-reply.py) | JSON, try and except | The first reply is fine. The other two are caught. |
| **[12. Put it together](https://chhavi-gg.github.io/python-for-ai-step-by-step/#12)**<br>[Code](steps/12-put-it-together.py) | Search, prompt, reply, check | Two answers from the notes, and one honest “I don’t know”. |

## What you have built by step 12

![A question goes through a search, a prompt, a model and a check](docs/how.jpg)

This pattern is called RAG (retrieval-augmented generation). The model in step 12 is a stand-in that repeats the best note, so you can see every part work without a key. The comment above it shows where a real model goes.

## How each step works

1. Read the few lines at the top.
2. Look at the code. The lines marked in green are new.
3. Change something and press **Run my code**, or press Ctrl and Enter.
4. If it breaks, you see the line and the reason. **Undo my changes** brings the working code back.

## Run it on your computer

Every step is also a normal Python file. With [Python](https://www.python.org/downloads/) 3.10 or newer:

```
git clone https://github.com/chhavi-gg/python-for-ai-step-by-step.git
cd python-for-ai-step-by-step
python steps/01-say-something.py
```

To check all twelve, run `python test/test_steps.py`. To open the guide itself, run `python -m http.server` and go to http://localhost:8000.

## Good to know

- The first visit loads Python into your browser, which can take a few seconds.
- Your code runs only in your browser and isn't sent anywhere.
- Changes are gone when you reload the page, so copy anything you want to keep.

## Where to go next

- [Ten Gemini Projects](https://github.com/chhavi-gg/ten-gemini-projects), [Ten OpenAI Projects](https://github.com/chhavi-gg/ten-openai-projects) or [Ten Claude Projects](https://github.com/chhavi-gg/ten-claude-projects): use a real model.
- [RAG with Sources](https://github.com/chhavi-gg/rag-with-sources): step 12, grown up.
- [Agentic AI Learning Path](https://github.com/chhavi-gg/agentic-ai-learning-path): what comes after that.

Python runs in the page with [Pyodide](https://pyodide.org) (MPL-2.0). This guide is under the MIT licence. See [LICENSE](LICENSE).
