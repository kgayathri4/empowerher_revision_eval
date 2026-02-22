function createBankAccount(){
    let balance = 0;
    let transactions = [];
    return {
        deposit(amount){
            if(amount <= 0){
                return "Error: Deposit amount must be positive.";
            }
            balance += amount;
            transactions.push(`Deposited: $${amount}`);
            return balance;
        },
        withdraw(amount){
            if(amount <= 0){
                return "Error: Withdraw amount must be positive.";
            }
            if(amount > balance){
                return "Error: Insufficient balance.";
            }
            balance -= amount;
            transactions.push(`Withdrew: $${amount}`);
            return balance;
        },
        getBalance(){
            return balance;
        },
        getTransactionHistory(){
            return transactions;
        }
    };
}

const acc=createBankAccount();
console.log(acc.deposit(100)); 
console.log(acc.withdraw(30));
console.log(acc.getBalance());
console.log(acc.getTransactionHistory());