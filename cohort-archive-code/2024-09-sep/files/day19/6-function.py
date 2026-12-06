#reusability
#pre defined function
import random
import math

#user defined function

def printFunction():
    print("Welcome to Ways travel")

printFunction()
printFunction()
printFunction()
printFunction()
printFunction()
printFunction()
printFunction()

print(random.random())

#heads and tails game
flip_coin = random.choice(["Heads","Tails"])
print(flip_coin)

#rock paper scissor game
system_choice = random.choice(["rock","paper","scissors"])
print("Rock")
print("Scissors")
print("Paper")
user_choice = input("Choose your choice: ")

print(f"User Chose: {user_choice} and System chose: {system_choice}")
# if user_choice == system_choice.lower():
if user_choice == system_choice:
    print("It's a tie")
elif (user_choice == "rock" and system_choice == "scissors") or (user_choice == "scissors" and system_choice == "paper") or (user_choice == "paper" and system_choice == "rock"):
    print("You win")
else:
    print("you lost")







