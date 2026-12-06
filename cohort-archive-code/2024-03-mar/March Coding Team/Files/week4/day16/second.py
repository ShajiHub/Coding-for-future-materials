#must not start with number and it can contain a-z A-Z 0-9 _underscore
firstName = "Sam"

#different case
my_first_name = "Python" # snake case / variable nmes
myFirstName = "Python" # camel case / class names
MyFirstName = "Python" # Pascal case / folder names
# = is for assign
a,b,c=50,60,70
d=90.8
print(a)
print(b)
print(c)

print("Result", a+b+c) # addition operation
# print(firstName+a) # concatenation / convert data type to string / type mismatch
print(firstName+" "+str(a))
res = a+d
print(res)
print(type(res))

#List like arrays

colors=["red","green","blue"]
print(colors[0])

#will accept multiple data types
address=["2244","Donara Drive", "MC3 1X1"]
print(address[0])
col1,col2,col3=colors
print(col3)
