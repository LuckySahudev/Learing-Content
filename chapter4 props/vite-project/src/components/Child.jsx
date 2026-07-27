import React from 'react'

const Child = (props) => {
  return (
    <div>
      <h1>{props.heading}</h1>
      <p>{props.para}</p>
    </div>
  )
}

export default Child
