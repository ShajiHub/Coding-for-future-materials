#if .. else statements

a = 300
b = 20

# if(a>b){
#     print();
# }else{}
if a < b:
    print("A is smaller")
else:
    print("B is smaller")

x = 9130
y = 90
z = 4509

#logical and
if (x >= y) and (x >= z):
    print("and hppened")
#logical or
if (x >= y) or (x >= z):
    print("or hppened")

#not

m=310
n=310
if(m!=n): #assignment operator
    print("Both are not equal")

if (m==n):
    print("Both are equal")  

if not(m==n): # logical operator
    print("Both are not equal")      