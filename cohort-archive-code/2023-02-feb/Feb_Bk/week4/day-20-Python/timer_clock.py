import time
import os

os.system('cls')

def countdown_timer(user_input_in_seconds):
    while user_input_in_seconds>=0:
        mins,secs = divmod(user_input_in_seconds,60)
    
        # print("{:02d}:{:02d}".format(mins,secs), end="\r")
        timer_var="{:02d}:{:02d}".format(mins,secs)
        print(timer_var, end="\r")# \r carriage return
        time.sleep(1)#delay
        user_input_in_seconds -= 1 #user_input_in_seconds = user_input_in_seconds - 1 
        
    print("Your time's up!")    

user_input_in_seconds = int(input("Enter a time in seconds : "))
countdown_timer(user_input_in_seconds)


#Sample for divmod
quotient, remainder= divmod(25,5)
# print(quotient) #5
# print(remainder) #0