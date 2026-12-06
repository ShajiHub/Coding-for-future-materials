import time

seconds = int(input("Enter time in seconds: "))

for i in range(seconds, 0, -1): #i = i -1
    mins, secs = divmod(i, 60)
    
    # print("\r",mins,":",secs, end='')
    print(f"\rTIme remaining: {mins:02d}:{secs:02d}", end='')
     # \r carriage return
    time.sleep(1) # for one second delay

print("Time's up")