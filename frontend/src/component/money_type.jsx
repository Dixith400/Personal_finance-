import React, { useState } from "react";
import { getTransactions, saveTransaction } from "../utils/storage";

const MoneyType = ({transaction, setTransaction}) => {
    const [selected, setSelected] = useState("");
    const [amount, setAmount] = useState("");



    const handleClick = () => {

        if (!amount || !selected) return;

        const newTransaction = {type:selected, amount:amount};
        const updated = [...transaction, newTransaction];

        saveTransaction(newTransaction);
        setTransaction(updated)
        setAmount("");
        setSelected("");
        
    }
    
    return (

        <>

        <div className="flex gap-10">
        
        <select value={selected} onChange={e =>  setSelected(e.target.value)} className="border rounded ">
            <option value="">-- PIck the type --</option>
            <option value="income"> Income</option>
            <option value ="expense"> Expense</option>
        </select>

        <input 
        type="number"
        value={amount}
        placeholder="enter the money"
        onChange={e => setAmount(e.target.value)}
        className="border rounded p-4">
        </input>

        <button onClick={handleClick} title="submit" className="border hover:gray-500 m-4 p-2 rounded ">
            submit
        </button>

        
        </div>

        
        </>

        
    )
}

export default MoneyType; 