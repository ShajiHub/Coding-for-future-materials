#while within while
#differance between continue and break
#How boolean works

#break and continue

for n in range(10):
    if n == 4:
        continue
    print(n)

print('-------------')

for n in range(10):
    if n == 4:
        break
    print(n)    

print('-------------')
print('Multiplication Table')

i = 1
while i <= 10:
    j = 1
    print(f'This is Table {i}')
    while j <= 12:
        print(i,'*',j,"=", i*j)
        # print(f"{i}  *  {j}  =  {i*j}")
        j+=1
    i+=1

allNum = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]
#odd number
for num in allNum:
    if num%2 != 0:
        print(num)

#even number
for num in allNum:
    if num%2 == 0:
        print(num)

print('---------range-----------')

for num in range(21):
    if num%2 != 0:
        print(num)

print('---------range based on user input-----------')
maxVal=int(input("Enter maximum value:"))


for num in range(maxVal):
    if num%2 != 0:
        print(num)

print('---------range with start and stop point-----------')
maxVal=int(input("Enter maximum value:"))
for num in range(5,maxVal):
    print(num)
 

print('---------range with start and stop point and step/skip-----------')
maxVal=int(input("Enter maximum value:"))
for num in range(100,maxVal,100):
 
    print(num)
        
print('---------range with start and stop point and step/skip reverse order-----------')
maxVal=int(input("Enter maximum value:"))
for num in range(maxVal,0,-100):
 
    print(num)        