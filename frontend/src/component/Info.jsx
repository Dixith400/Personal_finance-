{/* I am a biggner so explain */}
import React, { useEffect, useState } from "react";
import { getTransactions, removeTransaction } from "../utils/storage";
import { MdDelete } from "react-icons/md";

const Info = () => {
    
    const [transactions, setTransactions] = useState([]);
    const handRemove = (index) => {
        removeTransaction(index);
        setTransactions(getTransactions());
    }
   
    useEffect(() => {
        setTransactions(getTransactions());
    }, [])

    {/* why should we be using use effect now => to rerender the elements on creating new items so we need saveTransaction to identify when change occurs right */}
    
    return (
        <>
        <h1 className="p-4 m-4 text-3xl font-bold w-full overflow-hidden">Transaction History </h1>
        <div className='flex items-center justify-between w-full px-4 py-3 flex-col'>
        { 
        
            transactions.map((item, index) => {
               return (
                
                 <div className=" flex items-center justify-between w-full px-4 py-3 bg-gray-900 m-2 rounded border" key={index}>
                    <h1>{item.type}</h1>
                    <h1>:</h1>

                    <h1>{item.amount}</h1>
                    <button onClick={() => handRemove(index)}><MdDelete /></button>
                </div>
               )
            })
            
        }
        </div>
        </>
    )
}

export default Info;