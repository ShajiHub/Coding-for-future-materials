import sampledata


def calculate_net_salary(hours):#arguments
    net_salary=hours * sampledata.HOURLY_SALARY *(1 -(sampledata.TAX_RATE + sampledata.FEDERAL_TAX))
    print("Net salary : $" + net_salary)
  

calculate_net_salary(20)#parameters
calculate_net_salary(60)#parameters
calculate_net_salary(100)#parameters