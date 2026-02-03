import React from 'react'

function Navbar() {
    const buttons=['aboutus','helpus','login']
  return (
<div className="h-16 w-full bg-green-500/50">

<div className="flex justify-around">
            <div className='mt-5 mr-[60rem] text-xl'>
                  <h1>React</h1>
            </div>
           <div className="mt-5 flex gap-6">
               {buttons.map((btn,index)=>(
                <button key={index} className='text-xl'>{btn}</button>
               ))}
            </div>

        </div>
      
    </div>
  )
}

export default Navbar
