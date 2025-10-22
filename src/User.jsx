import React from 'react'

function User({a}) {
    console.log("this is user:",a)
  return (
    <div>
        <ul>
        {a.map((x)=>(<li key={x.id}>{x.name}</li>))}
        </ul>
    </div>
  )
}

export default User