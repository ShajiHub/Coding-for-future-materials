#difference beteen local and global variables

#global declaration

info = "Welcome to function"
test_global = "This message is global"
# c = 8765
def function_global():
    print(info)
    print(test_global)

def function_local():
    c = 100 #local variable
    test_global = "This message is local"
    print(test_global) #print the local change
    print(c) #Thisnwill not be identified globally

function_global()
print("------------------------")
function_local()
print("It's global again")
print(test_global)
# print(c)

