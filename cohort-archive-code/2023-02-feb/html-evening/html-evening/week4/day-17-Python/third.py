# difference between global and local variables

#global declaration
info="Welcome to function"
test_global="It's global now"

def function_first():
    print(info)  
    print("first function ends") #function ends

def function_for_local():
    #change will be reflected locally
    test_global="It's local now"
    print(test_global)


function_first()#function call
function_for_local()#function call
function_first()#function call

# test_global="Now changed"
#will retain the value changed globally
print(test_global)



# function function_name(){
#     sssasasa
#     saass
#     assa
#     fgfhgh
#     rtrbgfbv
#     fdgfdglkldfklklkl
# }