class Payment {
    process(amount) {
        throw new Error("Method must be implemented");
    }
}

class CreditCardPayment extends Payment {
    process(amount) {
        return `Processing $${amount} via Credit Card`;
    }
}

class PayPalPayment extends Payment {
    process(amount) {
        return `Processing $${amount} via PayPal`;
    }
}

class CryptoPayment extends Payment {
    process(amount) {
        return `Processing $${amount} worth of Crypto`;
    }
}

class PaymentFactory {
    createPayment(method) {
        switch(method) {
            case 'credit':
                return new CreditCardPayment();
            case 'paypal':
                return new PayPalPayment();
            case 'crypto':
                return new CryptoPayment();
            default:
                throw new Error('Invalid payment method');
        }
    }
}

const paymentFactory = new PaymentFactory();
const payment1 = paymentFactory.createPayment('credit');
const payment2 = paymentFactory.createPayment('paypal');
console.log(payment1.process(100));
console.log(payment2.process(200));