#user-defined module
import sampledata

#pre-defined module
import math


def calculate_net_salary(hours):#arguments
    net_salary=hours * sampledata.HOURLY_SALARY *(1 -(sampledata.TAX_RATE + sampledata.FEDERAL_TAX))
    print("Net salary : ",net_salary)
  

calculate_net_salary(20)#parameters
calculate_net_salary(60)#parameters
calculate_net_salary(100)#parameters

print(math.floor(math.sqrt(25)))

print(sampledata.sample)

# sampledata.test()


#40.5
print(math.floor(40.5))
print(math.floor(40.9))

print(math.ceil(40.1))
print(math.ceil(40.9))

print(math.floor(pow(2,3)))

print(round(40.3))
print(round(40.9))
print(round(40.5))
print(round(40.6))