import os
import platform
#os.system('cls') use this when you are sure that you have windows system
os.system('cls' if os.name == 'nt' else 'clear')#single line if

print(os.name)
print(platform.system())
print(platform.release())

#nt it's windows
# posix it's mac

# if os.name == 'nt': 
#     'cls'
# else:
#     'clear'