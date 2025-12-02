import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Quotes = () => {
    const[quotes,setquotes]=useState([]);

   useEffect(()=>{
    axios
    .get("https://dummyjson.com/quotes?limit=5")
    .then((response)=>{ 
        console.log(response.data);
        setquotes(response.data.quotes);
    })
    .catch((err)=>{
        console.error(err);
    });
   },[]);
  return (
    <div className='container'>
      <h1 className='text-center mb-4'>QUOTES</h1>
      <div className='row'>
        {quotes.map((q)=>(
            <div className='shadow p-3 mb-5 bg-body-tertiary rounded' key={q.id}>
                <div className='card-body m-2'>
                    <div>
                        <p><strong>{q.quote}</strong></p>
                        <p>{q.author}</p>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Quotes
