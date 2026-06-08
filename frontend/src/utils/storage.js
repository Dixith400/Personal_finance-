export const getTransactions = () => {    
    return (JSON.parse(localStorage.getItem("transaction")) || []);
};

// if the output is value

export const saveTransaction = (data) => {
    const existing =getTransactions();
    existing.push(data);
    localStorage.setItem("transaction" ,JSON.stringify(existing));
};


// how to accesss the element and that that to remove it
// asumption: we assign the key to the element, we remove it later 
export const removeTransaction = (index) => {
    const existing = getTransactions();
    existing.splice(index, 1);
    localStorage.setItem("transaction", JSON.stringify(existing));

}

// what if it is index, 3 