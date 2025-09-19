import React from 'react'

const Input = ({expense, handleChange, error, name, type, placeholder}) => {
  return (
      <div className='inputContainer'>
            {/* <input type='text' name = 'title' placeholder='title' className='FormInput'value={expense.title} onChange={handleTitle} ref={titleRef}/> */}
              <input type={type} name = {name} placeholder={placeholder} className='FormInput' value={expense} onChange={handleChange}/>
              <p className='form-error'>{error}</p>
        </div>
  )
}

export default Input
