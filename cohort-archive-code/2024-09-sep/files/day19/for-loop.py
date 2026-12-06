#iteration
# for item in sequence

# for(let i = 0;i<=10;i++){
#     some statement
# }
#iterating over range of numbers
for i in range(5):# excludes last number 5-0 to 4
    print(i)

print("-----starts with given number and exclues the end value------")
for i in range(1,15): #starts with given number and exclues the end value
    print(i)
print('------starts with given number and exclues the end value with increment value---------')
for i in range(1,15,4): #starts with given number and exclues the end value with increment value
    print(i)

print("---iterating over string---")
for letter in "WaysTravel":
    print(letter.upper())
# lower() for lower case upper() for uppercase