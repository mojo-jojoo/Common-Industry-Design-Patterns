class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedListIterator {
    constructor(head) {
        this.current = head;
    }
    
    next() {
        if (this.current) {
            const value = this.current.value;
            this.current = this.current.next;
            return value;
        }
        return null;
    }
    
    hasNext() {
        return this.current !== null;
    }
}

const node1 = new Node(10);
const node2 = new Node(20);
const node3 = new Node(30);

node1.next = node2;
node2.next = node3;

const iterator = new LinkedListIterator(node1);
while (iterator.hasNext()) {
    console.log(iterator.next());
}