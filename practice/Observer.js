let Observer=[]
function attach(user){
    Observer.push(user)
}
function detach(user){
    let newUsers=[]
    for(let i of Observer){
        if(i!=user){
            newUsers.push(i)
        }
    }
    Observer = newUsers
}
function notify(){
    for(let i in Observer){
        console.log(i+": Notified")
    }
}
attach("A")
attach("B")
notify()
attach("C")
detach("B")
notify()

const age=20
if(age<18){
    console.log("Not eligible")
}
else if(age==18){
    console.log("congrats")
}
else{
    console.log("Eligible")
}