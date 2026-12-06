import random
import os

os.system('cls')

def number_of_die():
    number_of_dice=input('number of dice : ')
    valid_dice=['1','2','one','two']
    if number_of_dice not in valid_dice:
       print("You cannot choose more than two!!!")
       number_of_die()  
    else:
        return number_of_dice    

def roll_dice():
    min_val=1
    max_val=6
    roll_again='y'
    
    while roll_again.lower() == 'yes' or roll_again.lower() == 'y':
        dice_count = number_of_die()

        if dice_count == '2' or dice_count =='two':
            print("Rolling the dice...")
            die_1 = random.randint(min_val,max_val)
            die_2 = random.randint(min_val,max_val)

            print("The values are...")
            print("Dice one:", die_1)
            print("Dice two:", die_2)

            roll_again = input("Roll again? ")
        else:
            
             print("Rolling the die...")
             die_1 = random.randint(min_val,max_val)

             print("Dice one value is:", die_1)

             roll_again = input("Roll again? ")

# number_of_die()             
roll_dice()