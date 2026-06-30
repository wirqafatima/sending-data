import React from 'react'
import Table from '../table/Table'
const  Card =({name,age,email}) => {
  return (
    <>
<h1>{name}</h1>
<Table  name={name} age={age}  email={email}/>


    </>
  )
}

export default Card