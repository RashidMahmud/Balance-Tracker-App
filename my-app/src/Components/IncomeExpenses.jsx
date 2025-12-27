import React from 'react'

function IncomeExpenses() {
  return (
    <>
        <div className='flex justify-around'>
            <div className='text-green-500'>
                <h3>Total Income</h3>
                <p className='text-xl'>250</p>
            </div>
            <div className='text-red-500'>
                <h3>Expenses</h3>
                <p className='text-xl'>150</p>
            </div>
        </div>
    </>
  )
}

export default IncomeExpenses;