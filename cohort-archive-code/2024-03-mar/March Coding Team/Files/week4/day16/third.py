#if..else

a = 50
b = 85
c = 80

# other programming language tab is for readability
# if(a>b){
#     console.log("A is bigger");
#     console.log("----------");
# }else{
#     console.log("B is bigger");
# } 

# In python Tab is must
# simple if
if a > b:
    print("A is bigger")
    print("----------")
else:
    print("B is bigger")
    print("----------")

print("----------out of if scope")
#else if - elif
#nested if
#logical and - and - both condition has to satisfy
if a>b and a>c:
    print("A is bigger")
elif b>c and b>a:
    print("And happened. B  is bigger")
else:
    print("C is bigger")
    
#Logical or -or -/ any one condition satisfaction is enough
    
if a>b or a>c:
    print("A is bigger")
elif b >c or b>a:
    print("B is bigger")
else:
    print("C is bigger")
    
#Logical not
    
x = 80
y = 180
#== comparison operator
if x==y:
    print("Both are equal")

#Logical not - not /!-
if x!=y:
    print("Both are not equal")

if not(x==y):
    print("Both are not equal")