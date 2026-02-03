import React, { useState } from 'react'

function Simpleform() {
  const [name,setname]=useState("")
  const [email,setemail]=useState("")
  const [password,setpassword]=useState("")
  const handlesubmit=()=>{
    if(!name || !email ||!password)
      alert("all the fields are required")
    else if(password.length<8)
      alert("password must be 8 characters")
    else 
      alert("login sucessfull")
  }
  return (
  
      <div className='flex items-center justify-center'>
      <form action="" className='bg-[green]/50  h-100 w-100 flex flex-col p-8 rounded-2xl mt-[10rem] shadow-2xl  shadow-black/50' onSubmit={handlesubmit}  >
      <h1 className='flex items-center justify-center mb-5 text-[2rem]'>Login page</h1>
        <input type="text" placeholder='name'  className='bg-[white] mb-4 h-10 rounded-md px-2' onChange={e=>{setname(e.target.value)}}/>
        <input type="email" placeholder='email' className='bg-[white] mb-4  h-10 rounded-md px-2' onChange={e=>setemail(e.target.value)} />
        <input type="text"  placeholder='password' className='bg-[white] h-10 rounded-md px-2'  onChange={e=>setpassword(e.target.value)} />
        <button className='mt-4  h-10 rounded-md bg-[purple] text-[white]'>submit</button>
      </form>
    </div>
  
  )
}

export default Simpleform
