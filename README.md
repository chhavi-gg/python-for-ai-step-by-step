# Python for AI, Step by Step

Learn the Python behind AI in twelve small steps, with pictures and things to click. There is nothing to install, nothing to type and nothing to wait for. You start with one sentence and end with a helper that answers from your own notes, and says "I don't know" when they don't have the answer.

**[Start step 1](https://chhavi-gg.github.io/python-for-ai-step-by-step/)**

![Twelve steps, from printing a sentence to a helper that answers from your notes](docs/cover.jpg)

| Before you start | |
| --- | --- |
| **Who it's for** | Complete beginners. You have never written code, or you forgot it |
| **Know first** | Nothing |
| **Why it matters** | Most AI tools and examples are written in Python. If you can read it, you can follow them |
| **At the end** | You can read simple Python and explain how an AI helper answers from notes |
| **Time and cost** | About 4 hours in total, free |

## How each step works

![Step 8: notes sorted by score on the left, and the Python lines explained on the right](docs/page.jpg)

1. **See the idea** in three or four pictures.
2. **Click something** and watch what happens.
3. **Read the few lines of Python** that do it, each one explained in plain words.
4. **Answer one question** to check that it makes sense.

## The twelve steps

| Step | The idea | In Python |
|---|---|---|
| **[1. Say something](https://chhavi-gg.github.io/python-for-ai-step-by-step/#1)** | Give a value a name, and you can use it again and again. That name is called a variable. | Variables and f-strings<br>[Code](steps/01-say-something.py) |
| **[2. Make a choice](https://chhavi-gg.github.io/python-for-ai-step-by-step/#2)** | The computer asks a question with a yes or no answer, and then takes one path. | if, elif and else<br>[Code](steps/02-make-a-choice.py) |
| **[3. Go through a list](https://chhavi-gg.github.io/python-for-ai-step-by-step/#3)** | A list keeps many things in order. A loop takes them one by one, so you write the work only once. | Lists and loops<br>[Code](steps/03-go-through-a-list.py) |
| **[4. Write a function](https://chhavi-gg.github.io/python-for-ai-step-by-step/#4)** | A function is a small machine. A word goes in, and every note with that word comes out. | Functions<br>[Code](steps/04-write-a-function.py) |
| **[5. Cut text into words](https://chhavi-gg.github.io/python-for-ai-step-by-step/#5)** | Compare whole words instead of letters. First make everything small, then cut the sentence into pieces. | Regular expressions and sets<br>[Code](steps/05-cut-text-into-words.py) |
| **[6. Count with a dictionary](https://chhavi-gg.github.io/python-for-ai-step-by-step/#6)** | A dictionary finds a value by its name, like a phone book. Here it keeps one number for each word. | Dictionaries<br>[Code](steps/06-count-with-a-dictionary.py) |
| **[7. Give rare words more weight](https://chhavi-gg.github.io/python-for-ai-step-by-step/#7)** | A word that is in every note tells you nothing. A rare word is a strong hint, so it counts for more. | Weights and logarithms<br>[Code](steps/07-give-rare-words-more-weight.py) |
| **[8. Find the best note](https://chhavi-gg.github.io/python-for-ai-step-by-step/#8)** | Add up the weights of the words a note shares with the question. The highest score goes on top. | Sorting by a score<br>[Code](steps/08-find-the-best-note.py) |
| **[9. Turn text into numbers](https://chhavi-gg.github.io/python-for-ai-step-by-step/#9)** | People use different words for the same thing. So AI turns a text into numbers that hold its meaning. | Embeddings and similarity<br>[Code](steps/09-turn-text-into-numbers.py) |
| **[10. Write the prompt](https://chhavi-gg.github.io/python-for-ai-step-by-step/#10)** | A model only knows what you send it. So send three things: the rules, the notes you found and the question. | Building a prompt<br>[Code](steps/10-write-the-prompt.py) |
| **[11. Check the reply](https://chhavi-gg.github.io/python-for-ai-step-by-step/#11)** | A model can be wrong and still sound sure. So check each reply before you show it to anyone. | JSON, try and except<br>[Code](steps/11-check-the-reply.py) |
| **[12. Put it together](https://chhavi-gg.github.io/python-for-ai-step-by-step/#12)** | All the parts become one helper. It answers from your notes, or it says that it doesn’t know. | Search, prompt, reply, check<br>[Code](steps/12-put-it-together.py) |

## What you understand by step 12

![A question goes through a search, a prompt, a model and a check](docs/how.jpg)

This pattern is called RAG (retrieval-augmented generation). The model in step 12 is a stand-in that repeats the best note, so you can follow every part without a key.

## If you want to run the Python

You don't have to. But each step is also a normal Python file, and the page shows the same numbers as the code. With [Python](https://www.python.org/downloads/) 3.10 or newer:

```
git clone https://github.com/chhavi-gg/python-for-ai-step-by-step.git
cd python-for-ai-step-by-step
python steps/01-say-something.py
```

To check all twelve, run `python test/test_steps.py`. To check the page, run `node --test`. To open the guide itself, run `python -m http.server` and go to http://localhost:8000.

## Three ideas to try

- **Easy:** Do steps 1 to 4 again and explain each one to a friend without looking.
- **Medium:** Write six notes about your own hobby, then work out by hand which one step 8 would pick for a question.
- **Harder:** Download the code and make step 12 answer from your own notes.

## Where this is used at work

Reading and changing small Python programs is part of the work of AI engineers, data analysts and testers. It also helps product managers talk to them.

## Next step

Use a real model in [Ten Gemini Projects](https://github.com/chhavi-gg/ten-gemini-projects), [Ten OpenAI Projects](https://github.com/chhavi-gg/ten-openai-projects) or [Ten Claude Projects](https://github.com/chhavi-gg/ten-claude-projects). Pick one. Step 12, grown up, is [RAG With Sources](https://github.com/chhavi-gg/rag-with-sources). The whole route is in [the AI path](https://github.com/chhavi-gg/agentic-ai-learning-path).

The icons are [Fluent UI System Color Icons](https://github.com/microsoft/fluentui-system-icons) (MIT). This guide is under the MIT licence. See [LICENSE](LICENSE).
