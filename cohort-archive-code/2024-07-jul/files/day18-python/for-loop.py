#in python we use List for arrays. and if you want implement real array numPY



#every string is like a array in python

for x in "apple":
    print(x)

colors = ["red","green","blue","orange","yellow","purple"]
#increment will happen by default and it will be by 1
print("show all colors from colors list")
for individual_colors in colors:
    print(individual_colors)

print("Example for continue")
#continue - skips the value/print
for individual_colors in colors:
    if(individual_colors == "orange"):
        continue #skip the value
    print(individual_colors)

print("Example for break")
#break - abort the execution once it finds the match

for individual_colors in colors:
    if(individual_colors == "blue"):
        break #abort the execution when it finds the value
    print(individual_colors)
print("print only when color is orange")

#To print only orange
for individual_colors in colors:
    if(individual_colors == "orange"):
        print(individual_colors)

#you want to specify set of times range() function
print("Exploring range function")
for x in range(100):#it will start from 0 and provide the number of values given 0,1,2,3,4
    print(x)

#you want to have starting point
print("Exploring range function - with starting value with excluding ending value")
for x in range(1,101):#by default skip is 1
    print(x)
print("skip by 2")
#skip by more than 1
for x in range(2,10,2):
    print(x)

#skip by negative value
print("skip by -2")
for x in range(10,2,-2):
    print(x)

print("Length of the colors list : ",len(colors))