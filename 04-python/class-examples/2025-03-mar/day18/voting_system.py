candidates ={"Areeba":0, "Dennis":0, "Maryam":0, "Rekha":0, "Safa":0,"Solomun":0,"Toby":0}

print("Candidates names: Areeba, Dennis, Maryam, Rekha, Safa,Solomun,Toby")

while True:
    voter_name =input("Enter candidate name or type exit if voting is done : ")

    if voter_name == "exit":
        break
    elif voter_name in candidates:
        candidates[voter_name] +=1
        print(f"Thanks for voting {voter_name}")
    else:
        print("Enter the right candidate")
    
    #winner
candidate_won = max(candidates, key=candidates.get)
    #max() function is used to get maximum of values or votes here
    #candidates.get is a method to return the values associated with the key(number of votes of a candidate)
    #max() iterates through dictionary, retrieves the vote count using candidates.get and returns the highest value

print(f"{candidate_won} won with {candidates[candidate_won]} votes")

#example
# fruits = ["apple","banana","cherry"]
#fruits[0]
#print (candidates["Areeba"])