import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Product = () => {
    const [product,setproduct]=useState([]);  
    useEffect(()=>{
          axios
          .get("https://dummyjson.com/products?limit=9")
          .then((response)=>{
           console.log(response.data);
           setproduct(response.data.products);
          })
          .catch((err)=>{
            console.error(err);
          });
    },[]);
  return (
    <div className='container'>
      <h1 className='text-center mb-4'>Products</h1>
      <div className='row'>
        {product.map((p)=>(
          <div className='col-md-4 mb-3' key={p.id}>
             <div className='card h-100 shadow-sm border border-2'>
                <img src={p.images} className='card-img-top' style={{height:"300px", padding:"40px"}}/>
                <div className='card-body'>
                    <div>
                    <h4 className='card-title'>{p.title}</h4>
                    <p className='card-text'>${p.price}</p>
                    <button className='btn btn-primary'>Buy Now</button>
                    </div>
                </div>
                
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Product
