#in python strings are arrays
col = "yellow"
print(col)
for n in col:
    print(n)
#variable
colors ="red"
print(colors)
#list
colors = ["red","green","blue"]
print(colors)
print(colors[2])

colors[2] = "purple"
print(colors)
print(colors[2])

colors.append("cyan") #it will append/add in the end
print(colors)

print(len(colors))

colors.pop(1) # To remove item from list

print(colors)
colors.remove("red")
print(colors)

# for(i=1;i<=name.length;i+=5){
# }
# for in loop
for n in colors:
    print(n)
