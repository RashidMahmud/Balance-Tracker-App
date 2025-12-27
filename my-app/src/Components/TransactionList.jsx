import React from 'react'

function TransactionList({transactions}) {
  return (
    <>
        <ul className='list-none container mx-auto'>
            {transactions.map((transaction)=>{
                <li className={` p-2 mt-2  ${transaction.amount > 0 ? "bg-green-500 text-white" : "bg-red-500 text-black"}`}>
                    {transaction.text}
                    <span className='float-right'>{transaction.amount}</span>
                </li>
            })

            }
        </ul>
    </>
  )
}

export default TransactionList;