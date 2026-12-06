#for loop

for x in range(5):#excludes last value
    print(x)
    # print(x+1)

print('----------------')

for x in range(10,20):#excludes the last
    print(x)

#even number
    
max_val = input("enter the number: ")#input comes as string
max_v = int(max_val)#type conversion has to be done int(variable)

for num in range(1,max_v):
    if num%2 == 0:
        print("The even number is: ",num)
    else:
        print("Odd number is: ", num)
print("For is done")        