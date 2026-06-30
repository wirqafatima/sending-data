import React from 'react'
import Card from '../card/Card'


const  Home =() =>{
    const data = [
{name:"Ali", age:22 ,email:"ali@gmail.com" },
{name:"Usama", age:22 ,email:"usama@gmail.com" },
{name:"Ahmad", age:22 ,email:"ahmad@gmail.com" },
{name:"Abdullah", age:22 ,email:"abdullah@gmail.com" },
    ]

return(
    <div>
        {
data.map(( val) =>{
return(
  <Card name={val.name}  age={val.age} email={val.email}/>
)
})
}
    </div>
)
}

export default Home