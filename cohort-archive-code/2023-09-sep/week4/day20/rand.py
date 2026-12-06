import random

# flip_coin = random.choice(["Head","Tails"])
# print(flip_coin)

# rand_choice = random.choice(["Rock","paper","Scissor"])
# user_input = input(f"What's your choice : rock/ paper/ scissor : ")

# print(f"You chose : {user_input}")
# print(f"System chose : {rand_choice}")

# if user_input== "Rock" and rand_choice == "Scissor":
#     print( "user won")
# else:    
#     print( "system won")

print(random.random())
print("will print random values between 1 and 9 excluding 9")
print(random.randrange(1,9))

print("will print random integer values between 1 and 9 including 9")
print(random.randint(1,9))

print("will print random integer values between 1 and 9 excluding 9 with skip/step 3")
print(random.randrange(1,9,3))
