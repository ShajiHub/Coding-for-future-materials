#pre defined module
import math
import random

print(math.ceil(23.5))
print(math.factorial(5))

print(random.random())

print(random.randint(1,10))#start from 1 includes the 10 as well
print(random.randrange(1,4))# exclude the last

user_choice=input("Enter your choice: ")
print("Your choice is: ",user_choice)
system_choice = random.choice(["Rock","Paper","Scissors"])
print("System choice: ", system_choice)
if user_choice=="Rock" and system_choice == "Paper":
    print("System wins")
elif user_choice=="Scissor" and system_choice == "Rock":
    print("User wins")