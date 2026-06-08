import React from "react";
import MoneyType from "./money_type";
import { getBalance, getTotalExpense, getTotalIncome } from "../utils/logic";
import { getTransactions } from "../utils/storage";



const Dashboard = ({transaction, setTransaction}) => {
    {/* how would we able to create the logic where we create the elements using */}
    
    const income = getTotalIncome(transaction);
    const expense = getTotalExpense(transaction);
    const balance = getBalance(transaction);

    return (
    <>
    <div className="h-screen overflow-y-auto ">
        <h1 className="text-5xl p-2 font-bold gap-6 w-full"> Dashboard</h1>
        <div className="w-full border mr-4 pr-4">
            {/* here margin or padding is not working */}
        </div>

        

        {/* how to get size for 3 equl boxes */}
        <div className=" grid grid-cols-3 gap-3 mt-5">
            
            <SummaryCard title="Income" amount={income} color="income" /> 
            <SummaryCard title="Expense" amount={expense} color="expense" />
            <SummaryCard title="balance" amount={balance} color="balance" />
            
            {/*similarly other 2 dives like this for income and expenditure */}
        </div>

        {/* Elements to add for info bar as the History */}
        <div className="w-full rounded mr-30 mt-10 flex justify-center  align-center">
            <MoneyType transaction={transaction} setTransaction={setTransaction}/>
            
            {/*income and expenses*/}
       
        </div>
        
    </div>
    
    </>
    );
}


const SummaryCard = ({title, amount, color}) => {
    const asset = {
        income: "text-green-600", 
        expense: "text-red-600",
        balance: "text-white"};

    const textColor = asset[color] ?? "text-gray-800"

    return (
        <div className="p-4 rounded-lg border m-4">
            <h1 className="text-sm ">{title}</h1>
            <h2 className={`text-2xl font-bold ${textColor}`}>{amount}</h2>
            
        </div>
    )
}

export default Dashboard;