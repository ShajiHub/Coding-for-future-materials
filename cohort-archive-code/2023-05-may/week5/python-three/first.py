# for constant
PI=3.14

#functions
#difference between global and local variables
info="Welcome to function"
test_global = "It's global now"#global
print(test_global)

def function_first():
    print(info)
    print("first function ends")#functions ends

def function_for_local():
    test_global = "Now it's local"
    print(test_global)

function_first()
function_for_local()  
print(test_global)

print(type(PI))

     

    