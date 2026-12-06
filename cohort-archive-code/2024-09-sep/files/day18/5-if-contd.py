# greatest of 3 numbers
#nested if
a=60
b=30
c=20

# a = input("Enter A value: ")
# b = input("Enter B value: ")
# c = input("Enter C value: ")

# if a>b and a>c:
#     larger = a
# elif b>c and b>a:
#     larger = b
# else:
#     larger = c

#logical operation and or not
#nested if
if a>b and a>c:
    larger = a
    if (a > 15) and (a<30):
        print("Eligible for YESS program")
    elif(a > 18):
        print("Eligible for Employment services")
elif b>c and b>a:
    larger = b
    if (a > 15) and (a<30):
        print("Eligible for YESS program")
    elif(a > 18):
        print("Eligible for Employment services")
else:
    larger = c
    if (a > 15) and (a<30):
        print("Eligible for YESS program")
    elif(a > 18):
        print("Eligible for Employment services")

# factorial

# 5! = 5*4*3*2*1
# 3! = 3*2*1
#0! = 1
n = int(input("enter n value for finding factorial"))

def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n-1)

print(f"Factorial of {n} is {factorial(n)}")