# uses of python
# it's used for web development
# data science and machine learning
# automation and script
# Game development


# it is very  simple language
# web framework - Django, Flask, FastAPI

# - single line comment
#python will avoid this literal - tricking the pyhton to use this as multi-line comment
"""
uses of python
it's used for web development
data science and machine learning
automation and script
Game development
"""
# variable name can start with alphabet or _
#varible cannot start with number
#A-Z 0-9 _a-z
#it is case sensitive name Name is considered as different variable names.
#no space is allowd in between

#variable
num = 100
# Naming convention
first_name = "John" # snake case
firstName = "John" # camel case
FirstName = "John" # pascal case
dollar_sign="$"
isValid = True
x = 100
y = 15.6
# for assigning different values to different varible names in same line
a,b,c = 200,450,600
# for assigning same value to different varible names in same line
m=n=o=p = 690
student_name = "Imran"

print(num)

print("The name of the the student",student_name)
# type() is predefined function
print("the data type of student_name variable is", type(student_name))
print('x is ', type(x))
print('y is ', type(y))
print("The values of x and y are",x,y)
print(a)
print(b)
print(c)
print(m)
print(p)

# List
colors = ["red","green","blue"]
print(colors[0])
#unpack the list to different varables

color1, color2, color3 = colors
print(color3)


#concatenation
# this will not work because in python you have to convert everything to string before concatenation
# print(first_name+num)
print(dollar_sign+str(x))


#casting
# int()
#str()
# float()
a = 200
print(a)
print(float(a))