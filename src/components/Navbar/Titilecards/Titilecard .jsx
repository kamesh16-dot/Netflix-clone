import React, { useEffect, useRef } from 'react'
import './Titilecard.css'
import cards_data from '../../../assets/cards/Cards_data'

 
const Titilecard  = ( {title,category}) => {
  const cardRef =useRef();
 const handlewheel = (event)=>{
    event.preventDefault();
    cardRef.current.scrollLeft += event.deltaY;
 }
 useEffect(()=>{
              cardRef.current.addEventListener('wheel',handlewheel)
 },[])
  return ( 
    <div className='titile-card'>
      <h2> {title?title:"Popular on Netflix"}  </h2>
      <div className="titilecard-content  " ref={cardRef} >
        {cards_data.map((item, index) => (
          <div className="titilecard-item" key={index}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Titilecard 
