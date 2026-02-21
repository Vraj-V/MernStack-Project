import React, { useState } from 'react'
import axios from 'axios'
import API_URL from '../config'


const Create = ({ todos ,setTodos }) => {
  const [input, setInput] = useState('')

  const handleChange = (e) => {
    setInput(e.target.value)
    console.log(e.target.value)
  }

  const handleSubmit = async (e) => { 
    e.preventDefault()

    try {
      const response = await axios.post(`${API_URL}/add`, { task: input })
      console.log('Todo added:', response.data)
      setTodos([...todos, response.data])
      setInput('')
    } catch (error) {
      console.error('Error adding todo:', error)
    }
  }

  return (
    <form className='create-form' onSubmit={handleSubmit}>
      <input type="text" name='todo' value={input} onChange={handleChange} />
      <button className='btn' type='submit'>Add</button>
    </form>
  )
}

export default Create
