#difference between global and local declarations
#global variable declaration
info = "Welcome to function"
test_global = "This statement is global"

def function_global():
    print(info)
    print(test_global)

def function_local():
    local_var = 100 # local variable
    test_global = " This statement is chaged in local"
    print(test_global)
    print(local_var)

#make a function call
print("--------------------")
print('global functiuon call')
print("--------------------\n")
function_global()
print("--------------------")
print('local functiuon call')
print("--------------------\n")
function_local()
print("--------------------")
print('global variable print')
print("--------------------\n")
print(test_global)
# print(local_var) you cannot print bcoz it is local


