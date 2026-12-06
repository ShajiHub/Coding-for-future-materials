#importing user defined module
import sampledata
import sampfunctions
#pre defined module

import math

#you are changing it as script. you cannot transfer this program as module to anywhere
def main():
    print(math.sqrt(25))
    # function f_name(){

    # }

    # f_name = () => {

    # }

    #function in python

    def calculateNetsalary(hours):#parameters
        #formula for finding net salary
        net_salary = hours * sampledata.HOURLY_SALARY * (1 - (sampledata.TAX_RATE+sampledata.FEDERAL_TAX))
        print("Net Salary : ",net_salary)

    #function call

    calculateNetsalary(35)#arguments
    calculateNetsalary(65)
    sampfunctions.print_message()

if __name__ == '__main__':
    main()