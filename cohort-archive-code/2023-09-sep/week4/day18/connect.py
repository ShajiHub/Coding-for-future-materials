#user-defined module
import sampledata

#pre-defined module
import os
import math

os.system('cls') #clear screen

# function function_name(){
#             content goes here
# DSFSDS
#     kjdfkj
# }

def calculate_net_salary(hours):#arguments
    net_salary = hours * sampledata.HOURLY_SALARY *(1-(sampledata.TAX_RATE + sampledata.FEDERAL_TAX))
    print(f"Net Salary for {hours} hours : ", net_salary)
    # print("Net salary:", net_salary)
    # print(f"Net salary of "+ str(hours) +" hours!!!")
    # print(net_salary)

calculate_net_salary(20)#parameters
calculate_net_salary(80)

sampledata.some_msg()

print(math.ceil(25.3))
print(math.floor(25.9))
print(math.factorial(5))
# n = 5 * 4 * 3 * 2 * 1
print(round(20.3))
print(pow(2,4))

