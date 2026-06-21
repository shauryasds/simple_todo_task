import React from 'react'

function Todo() {
  return (
    <div>
        
        <div className='flex items-center justify-center p-4'>List of todo will be here</div>
        <div className='flex justify-between items-center'>
            <div className='flex items-center'>
                
                <span className='text-lg font-bold'>Todo 1</span>
            </div>
            <div className='flex items-center'>
                <button className='bg-red-500 text-white px-4 py-2 rounded-md'>Delete</button>
            </div>
        </div>
    </div>
  )
}

export default Todo