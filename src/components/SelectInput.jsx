import React from 'react'

const SelectInput = ({expense, handleChange, name , error, options}) => {
  return (
            <div className='inputContainer'>
                <select className='FormInput' name = {name} value={expense} onChange={handleChange} >
                     <option hidden>category</option>
                     {options.map((item, indx) => <option value={item} key={indx}> {item} </option> )}       
                </select>
                <p className='form-error'>{error}</p>
            </div>
  )
}

export default SelectInput
