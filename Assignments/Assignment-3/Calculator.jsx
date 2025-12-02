import React, { useState } from 'react'
import './Calculator.css'

function Calculator() {
    const [value,setValue]=useState('');
  return (
     <div classNameName="container">
        <div classNameName="calculator">
            <form action="" >
                <div classNameName='display'>
                    <input type='text' value={value}/>
                </div>
                <div>
                    <input type='button' value="AC" onClick={e=>setValue('')}/>
                    <input type='button' value="Delete" onClick={e=>setValue(value.slice(0, -1))}/>
                    <input type='button' value="." onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="/" onClick={e=>setValue(value+e.target.value)}/>
                </div>
                <div>
                    <input type='button' value="7" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="8" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="9" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="*" onClick={e=>setValue(value+e.target.value)}/>
                </div>
                <div>
                    <input type='button' value="4" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="5" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="6" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="+" onClick={e=>setValue(value+e.target.value)}/>
                </div>
                <div>
                    <input type='button' value="1" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="2" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="3" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="-" onClick={e=>setValue(value+e.target.value)}/>
                </div>
                <div>
                    <input type='button' value="00" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="0" onClick={e=>setValue(value+e.target.value)}/>
                    <input type='button' value="=" classNameName='equal' onClick={e=> setValue(eval(value))}/>
                </div>
            </form>
        </div>
     </div>
  )
}

export default Calculator
