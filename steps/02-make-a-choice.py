# The computer checks a question and picks a path.
hour = 18

if hour < 10:
    print("We open at 10.")
elif hour < 18:
    print("Come in!")
else:
    print("We are closed.")
    print(f"We open again in {24 - hour + 10} hours.")
