import random
u_choice=""

rand_choice = random.choice(['Rock','Paper','Scissors'])
import random

print(random.random())

print(random.randint(1,6))#include 6
print(random.randrange(1,6))#excludes 6
print(random.uniform(5.5,10.5))#for decimal
print(round(random.uniform(5.5,10.5),4))#to get 4 decimal place
print(round(random.uniform(5.5,10.5),2))#to get 2 decimal place


#To choose from list
u_choice=input("Enter your choice :")
print("You chose : ", u_choice)
print("System Chose:",rand_choice)

