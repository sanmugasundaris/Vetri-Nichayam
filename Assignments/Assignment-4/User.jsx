import React from 'react'
import Data from '../assets/Users.json'

const User = () => {
  return (
    <div classNameName='container mt-5'>
      <h2 classNameName='text-center fw-bold mb-4'>User Profile</h2>
      <div classNameName='row border border-primary'>
        {Data.map((D)=>(
            <div classNameName='col-md-4 mb-4 border border-primary'><img src={D.picture} classNameName='w-75'></img>
             <div classNameName='card-body p-2'>
              <h4>{D.name.title}. {D.name.first}{D.name.last}</h4>
              <p><strong>Gender:</strong> {D.gender}</p>
              <p><strong>email:</strong> {D.email}</p>
              <p><strong>cell:</strong> {D.cell}</p>
              <p><strong>location:</strong> {D.location.city}, {D.location.state}, {D.location.country}, {D.location.postcode}</p>
             </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default User
