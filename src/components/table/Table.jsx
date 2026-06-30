import React from 'react'

const Table=({name,age,email})=> {
  return (
    <>
    <table>
<tr>
    <td>Name:</td>
    <td>{name}</td>
</tr>
<tr>
    <td>Age:</td>
    <td>{age}</td>
</tr>
<tr>
    <td>Email:</td>
    <td>{email}</td>
</tr>
    </table>
    </>
  )
}

export default Table