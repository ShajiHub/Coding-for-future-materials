#pre defined module
import random
import math
import os

#user defined module
import sampledata

os.system('cls')#clear screen
#function
# hour_salary = 45
def calculate_net_salary(hours):
    net_salary = hours * sampledata.hourly_salary * ( 1 - (sampledata.federal_tax+sampledata.tax_rate))
    print(f"The net salary for {hours} hours including tax is: {net_salary}")

hours=input("enter number of hours:")
calculate_net_salary(int(hours))
sampledata.printText()
print(math.factorial(5))