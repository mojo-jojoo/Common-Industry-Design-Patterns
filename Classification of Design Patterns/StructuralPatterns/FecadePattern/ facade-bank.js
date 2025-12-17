class AccountService {
    verify(account) {
        console.log(`Verified ${account}`);
        return true;
    }
}

class BalanceService {
    getBalance(account) {
        console.log(`Balance for ${account}: $1000`);
        return 1000;
    }
}

class TransactionService {
    transfer(from, to, amount) {
        console.log(`Transferred $${amount} from ${from} to ${to}`);
    }
}

class BankFacade {
    constructor() {
        this.account = new AccountService();
        this.balance = new BalanceService();
        this.transaction = new TransactionService();
    }
    
    makeTransfer(from, to, amount) {
        if (this.account.verify(from)) {
            const bal = this.balance.getBalance(from);
            if (bal >= amount) {
                this.transaction.transfer(from, to, amount);
                console.log("Transfer successful!");
            }
        }
    }
}

const bank = new BankFacade();
bank.makeTransfer("ACC123", "ACC456", 500);