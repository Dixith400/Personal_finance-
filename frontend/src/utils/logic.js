
export const getBalance = ( transaction ) => {
    return transaction.reduce((total , tn) => {
        if (tn.type === "income") return total + Number(tn.amount);
        if (tn.type === "expense") return total - Number(tn.amount);
        return total;
    }, 0);
};


// should we write the income and expense in different functions or in same functions
// ans: we should write income and expense in different functions so that different functions can do different job.


// from where to we access the data, local storage or component value directly 
// Ans from local storage we access the data.

export const getTotalIncome = (transaction) => {
    console.log("transactions received:", transaction);
    return transaction.filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);
}

export const getTotalExpense = (transaction) => {
    console.log("transactions received:", transaction);
    return transaction.filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);
}