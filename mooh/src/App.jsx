import React, { useState } from 'react'
import Button from './components/Button';

const App = () => {

  const [name, setName] = useState("")
  const [pass, setPass] = useState("")

  function Save(event) {
    event.preventDefault();
    console.log(name, pass);
  }


  return (
    <div className='p-10 flex flex-col items-center justify-center gap-6'>

      <h1
        className='p-2 w-fit text-3xl font-bold bg-fuchsia-800/20 rounded-2xl'
      >
        Login Page
      </h1>

      <form
        className='p-10 flex flex-col items-center justify-center gap-6'
      >
        <input
          onChange={(event) => setName(event.target.value)}
          value={name}
          className='cursor-pointer outline-1 rounded-xl p-2 font-semibold'
          type="text" placeholder='Name'
        />


        <input
          onChange={(event) => setPass(event.target.value)}
          value={pass}
          className='cursor-pointer outline-1 rounded-xl p-2 font-semibold'
          type="password" placeholder='Password'
        />
      </form>

      <div>
        <button
          type='submit'
          onClick={Save}
          className='bg-gray-600/30 px-5 py-2 rounded-xl cursor-pointer text-xl font-bold '
        >
          Submit
        </button>
      </div>
    </div>
  )
}

export default App