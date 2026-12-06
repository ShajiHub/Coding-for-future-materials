#Dice program

import random
import os


def number_of_die():
    while True:
        try:#exception handling
            print("Please type 1 or 2 or one or two ")
            number_of_dice = input(f"Number of dice: ")
            valid_entries = ['1','2','one','two']
            if number_of_dice not in valid_entries: 
                raise ValueError("You cannot choose more than 1 or 2")
            else:
                return number_of_dice
        except ValueError as err:
            print(err)    

def roll_dice():

    os.system('cls')
    min_val = 1
    max_val = 6
    roll_again = 'y'

    while roll_again.lower() == 'y' or roll_again.lower() == 'yes':
        die_amount = number_of_die()

        if  die_amount == '2' or  die_amount == 'two':
            print("Rolling a dice...")
            dice_1 = random.randint(min_val,max_val)
            dice_2 = random.randint(min_val,max_val)

            print("the values are:")
            print("Dice one : ", dice_1)
            print("Dice two : ", dice_2)
            print("Total : ",dice_1 + dice_2)

            roll_again = input("Do you want to Roll again?")
        else:
            print("Rolling a die...")    
            dice_1 = random.randint(min_val,max_val)

            print("The value is : ", dice_1)
            roll_again = input("Do you want to Roll again?")


if __name__ == '__main__':
    roll_dice()