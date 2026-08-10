l=[1,2,True,"HI",3.567]
l.append(3)
l.pop()
print(l.index("HI"))
l.pop()

s=set()
s.add(65)
s.add(89)
print(min(s))
print(max(s))

d={1:'A',2:'B',3:'C'}
for k,v in d.items():
    print("key:",k,"value:",v)

# FIXED HERE (list instead of set)
L=[1,2,3,4,1,2,1,2,5]

from collections import Counter
freq=Counter(L)
print(freq)

new_l=[-1]*6
for i in L:
    new_l[i]+=1
print(new_l)

S=set(L)
for i in S:
    print(i,':',L.count(i))

from itertools import permutations
P=[1,2,3]
p=permutations(P)
for i in p:
    print(i)
print("Combinations")
from itertools import combinations
for i in range(1,len(P)+1):
    for c in combinations(P,i):
        print(c)

def function(l):
    print(l)
function(l)

class Class1():
    def __init__(self,i):
        self.i=i
    def function1(self):
        print(self.i)
    def function2(self,j):
        print(j)

obj=Class1(1)
obj.function1()
obj.function2(3)

users={"name":"Tharini","age":19}
import json
res=json.dumps(users)
print(res)
with open("myapp/src/Demo3.json","r") as file:
    data = json.load(file)

print(data)