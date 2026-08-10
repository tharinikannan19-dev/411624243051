// fetch('https://jsonplaceholder.typicode.com/posts/1')
// .then(response=>response.json())
// .then(data=>console.log(data))

fetch('https://jsonplaceholder.typicode.com/posts/1',
    {
        method:'DELETE'
        // method:"PATCH",
        // headers:{
        //     'Content-Type':'application/json'
        // },
        // body:JSON.stringify({
        //     title:'My Post'
        //     //body:'Learning fetch',
        //     //userId:2
        // })
    }
)
.then(response=>response.json())
.then(data=>console.log(data))