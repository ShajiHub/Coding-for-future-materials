import time
import os

os.system('cls')

def countdown_timer(user_input_in_seconds):
    while user_input_in_seconds >= 0:
        mins,secs = divmod(user_input_in_seconds,60)
        # print(mins,secs)
        # print(mins,secs, end="\r")
        print("{:02d}:{:02d} ".format(mins,secs), end="\r")
        time.sleep(1) # for 1 sec delay
        user_input_in_seconds -= 1 # i=i-1

# countdown_timer(61)

user_input_in_seconds = int(input("Enter a time in seconds :"))
countdown_timer(user_input_in_seconds)



