fname="John"
lname="Abraham"

#simple way
print(lname)
print("Welcome " + fname)
print("Welcome" , fname)

#another way
fullname=fname+" "+lname
print(fullname + "!!!!")

#print using format
print(" Welcome     {} {} !!!!".format(fname,lname))

# Another way using format
print(f'Welcome {fname} {lname}  !!!!')

print('You\'re Awesome')