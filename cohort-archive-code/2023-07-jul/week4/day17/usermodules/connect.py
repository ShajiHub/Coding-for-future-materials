#user-defined module
import sampledata

#pre-defined module
import os
import math

os.system('cls') #clearscreen

def calculate_net_salary(hours):#arguments
    net_salary = hours * sampledata.HOURLY_SALARY *(1-(sampledata.TAX_RATE + sampledata.FEDERAL_TAX))
    print("Net Salary :", net_salary)

calculate_net_salary(35)#parameters   
calculate_net_salary(100) 
sampledata.some_msg()

print(math.ceil(30.1))
print(math.floor(40.9))
print(round(40.5))
print(pow(2,3))