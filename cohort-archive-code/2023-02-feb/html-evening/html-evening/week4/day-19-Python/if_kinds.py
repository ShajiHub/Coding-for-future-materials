#if.. else statements

a = 100
b = 30

if a < b:
    print("A is Smaller")
else:
    print("B is smaller") 


#using javascript syntax
# if(a>b){
#     print("A is Larger");
# } else  {
#     print("B is Larger");
# }   

#Assignment operators
# <= less than equals
# >= greater than equals
# == equals
# != not equals

#logical operators
#and both condition satisfies
#or either one condition satisfies
#not

num1=600
num2=80
num3=400

if (num1 >= num2) and (num1 >= num3):
    largeNum= num1
elif (num2 >= num1) and (num2 >=num3):
    largeNum= num2
else:
    largeNum=num3    
print("Largest number is:",largeNum)    



# difference between and & or

x=700
y=250
z=850

if (x>=y) and (x >= z):
    print("and happened")

# x=700
# y=250
# z=850

if (x>=y) or (x >= z):
    print("or happened")    

# ==

m=10
n=10
if(m==n):
    print("Both are equal")

m=30
n=210
if(m != n): #assignment operator
    print("Both are not equal")

if not(m == n): #logical operator
    print("Both are not equal!!!")    

