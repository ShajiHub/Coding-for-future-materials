#importing predefined module to use its content and function
import random

# Generating Random Numbers:

# Random integer: Generate a random integer between two specified values.
# Random float: Generate a random float number between 0.0 and 1.0.
# Random choice/uniform: Select a random element from a non-empty sequence.
# Shuffle: Randomly shuffle the elements of a list.

# random_int = random
# Random integer: Generate a random integer between two specified values.ex:1 to 10
ran_integer = random.randint(1,10)
print(ran_integer)
# default random
# Random float: Generate a random float number between 0.0 and 1.0.
ran_float = random.random()
# print(ran_float)
print(f"The float random values generated are{ran_float}")

#restricting the range
ran_uniform = random.uniform(1.1, 4.4)
#format float "%.2f" %
print("%.4f" % ran_uniform)
# https://www.geeksforgeeks.org/string-formatting-in-python/

#select random elemets from list

list_items = ["tent","fire starter","tarp", "torch"]
random_choice = random.choice(list_items)
print("Camping items suggestion : ", random_choice)

#toss the coin game
toss_a_coin = ["Head", "Tail"]
toss_result = random.choice(toss_a_coin)
print(toss_result)