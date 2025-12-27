import React from 'react'

function AddTransaction() {
  return (
    <>
        <form>
            <input type="text" value={text} placeholder='please add details' className='p-2 m-2 border border-indigo-500'></input>
            <input type="number" value={amount} placeholder='enter your amount' className='p-2 m-2 border border-indigo-500'></input>
            <button type="submit" className='bg-blue-500 text-white p-2 rounded '>Add Amount</button>
        </form>
    </>
  )
}

export default AddTransaction;