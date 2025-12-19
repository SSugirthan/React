import React from 'react'

function Card(props) {
  return (
  <>
  <div>
    <img style={{width:"700px",height:"500px"}}src={props.img} alt="Sita Ramam" />
    <p>Name :{props.name}</p>
    <p>Rating :{props.rating} </p>
    </div></>
  )
}

export default Card