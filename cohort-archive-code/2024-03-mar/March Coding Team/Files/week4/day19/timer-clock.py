import time
import os

os.system("cls")

def countdown_timer(user_input_in_secs):
    while user_input_in_secs >=0:
        mins,secs = divmod(user_input_in_secs,60)

        # print(mins,secs)
        print("{:02d}:{:02d}".format(mins,secs), end="\r") # carriage return
        time.sleep(1)#for delay
        user_input_in_secs -= 1
    print("Time's up")    

input_in_secs = int(input("Enter the time in seconds: "))
countdown_timer(input_in_secs)
