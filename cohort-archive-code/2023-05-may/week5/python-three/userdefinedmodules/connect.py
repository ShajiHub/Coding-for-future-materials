import sampledata 

def calculate_net_salary(hours):#arguments
    net_salary=hours * sampledata.HOURLY_SALARY*(1-(sampledata.TAX_RATE + sampledata.FEDERAL_TAX))
    print("Net Salary : $" + str(net_salary))
    # print("Net Salary : $" ,net_salary)


calculate_net_salary(10)
calculate_net_salary(25)
calculate_net_salary(55)#parameters