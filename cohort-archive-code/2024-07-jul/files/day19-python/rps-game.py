import random

# function to get computer's choice
def get_computer_choice():
    choices = ['rock','paper','scissors']
    return random.choice(choices)

# function to get user's choice
def get_user_choice():
    user_choice = input("Enter your choice(rock,paper,scissors)").lower()
    while user_choice not in ["rock","paper","scissors"]:
        print("It is invalud choice. Please try again!")
        user_choice = input("Enter your choice(rock,paper,scissors)").lower()
    return user_choice

#function to determine who is the winner
def determine_winner(user_choice,computer_choice):
    if user_choice == computer_choice:
        return "It's a tie!"
    # elif (user_choice == 'rock' and computer_choice == "scissors") or \
    #      (user_choice == 'paper' and computer_choice == "rock") or \
    #      (user_choice == 'scissors' and computer_choice == "paper"):
    elif (user_choice == 'rock' and computer_choice == "scissors") or (user_choice == 'paper' and computer_choice == "rock") or (user_choice == 'scissors' and computer_choice == "paper"):
        return "User Win!"
    else:
        return "User lose!"
    
def main():
    print("Welcome to rock paper scissors game!")

    user_choice = get_user_choice()
    computer_choice = get_computer_choice()

    print(f"User chose : {user_choice}")
    print(f"The Compuer chose : {computer_choice}")

    winner = determine_winner(user_choice,computer_choice)
    print(winner)

    # get_computer_choice()
    # get_user_choice()
    # determine_winner(user_choice,computer_choice)

if __name__ == '__main__':
    main()