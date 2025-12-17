class OldPayment {
    makePayment(amount, card) {
        return `OLD: Paid $${amount} with card ${card}`;
    }
}

class NewPaymentGateway {
    process(paymentDetails) {
        return `NEW: Processed $${paymentDetails.amount} from ${paymentDetails.card}`;
    }
}

class PaymentAdapter {
    constructor(oldPayment) {
        this.oldPayment = oldPayment;
    }
    
    process(paymentDetails) {
        const result = this.oldPayment.makePayment(paymentDetails.amount, paymentDetails.card);
        return result.replace('OLD:', 'ADAPTED:');
    }
}

const old = new OldPayment();
const adapter = new PaymentAdapter(old);
console.log(adapter.process({amount: 100, card: "1234"}));