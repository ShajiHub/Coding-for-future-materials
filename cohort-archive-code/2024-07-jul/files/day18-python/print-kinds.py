first_name = "John"
last_name = "Doe"
welcome_msg = "Welcome to python programming!!"

print("Hello",first_name,"!",welcome_msg) #, will add one space by default
#when everything is string + will act as concatenation
print("Hello "+first_name+" ! "+welcome_msg)#here the space has to be manually given

#older way

print("Hello {} ! {}".format(first_name,welcome_msg))

#new way more simplified way

print(f"Hello {first_name} {last_name} ! {welcome_msg}") # f is for format it's must

# escape charater
# print("It's a wonderful day and it's "Thursday"")
print("It's a wonderful day and it's \"Thursday\"")
# print('It's a wonderful day and it's "Thursday"')
print('It\'s a wonderful day and it\'s "Thursday"')
