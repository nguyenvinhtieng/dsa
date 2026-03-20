export class Node<T> {
    value: T;
    next: Node<T> | null;

    constructor(value: T) {
        this.value = value
        this.next = null;
    }
}

export class LinkedList<T> {
    head: Node<T> | null;
    length: number;
    constructor() {
        this.head = null;
        this.length = 0;
    }

    // insert at head
    prepend(value: T){
        const newNode = new Node(value)
        if(this.head === null) {
            this.head = newNode;
            this.length++;
            return;
        }
        newNode.next = this.head;
        this.head = newNode;
        this.length++;
    }

    // insert at last
    append(value: T){
        if(this.head === null) {
            this.prepend(value)
            return;
        }
        const newNode = new Node(value);
        let currentNode = this.head;
        while(currentNode.next !== null) {
            currentNode = currentNode.next
        }
        currentNode.next = newNode;
        this.length++;
    }

    // insert at index
    insert(index: number, value: T){
        if(index < 0 || index > this.length){
            throw new Error(`Can not insert at index ${index}`)
        }
        if(index === 0){
            this.prepend(value);
            return;
        }

        if(index === this.length) {
            this.append(value)
            return;
        }

        const newNode = new Node(value);
        let currentNode = this.head;
        for(let i = 0; i < index - 1; i++) {
            currentNode = currentNode?.next as Node<T>
        }

        newNode.next = currentNode?.next as Node<T>
        currentNode!.next = newNode;
        this.length++

    }

    // remove at first
    removeFirst(){
        if(this.head === null) {
            throw new Error(`Can not remove at fist for empty linked list`)
        }
        this.head = this.head.next
        this.length--;
    }

    // remove at last
    removeLast(){
        if(this.head === null) {
            throw new Error(`Can not remove at last for empty linked list`)
            return;
        }
        
        let currentNode = this.head;
        if(this.head.next === null){
            this.removeFirst()
            return;
        }
        while(currentNode.next !== null && currentNode.next.next !== null) {
            currentNode = currentNode.next
        }
        currentNode.next = null
        this.length--;
    }

    // remove at index
    remove(index: number){
        if(this.head === null || this.length <= index || index < 0){
            throw new Error(`Can not remove item at index ${index}`)
        }
        if(index === (this.length - 1)) {
            this.removeLast();
            return;
        }

        if(index === 0){
            this.removeFirst();
            return;
        }

        let currentNode = this.head
        for(let i = 0; i < index - 1; i++){
            currentNode = currentNode.next as Node<T>
        }

        currentNode.next = currentNode.next?.next as Node<T>
        this.length--;
    }

    // print
    print(){
        if(this.head === null) {
            console.log('Linked List Empty')
            return;
        }

        let currentNode: Node<T> | null = this.head;
        let index = 0;
        console.log('')
        console.log('-----LINKED LIST VALUE-----')
        while(currentNode !== null){
            console.log(`Node ${index}: ${currentNode.value}`);
            index++
            currentNode = currentNode.next;
        }
        console.log('---------------------------')
        console.log('')
    }
}

try {
    const list = new LinkedList<number>()
    list.append(1)
    list.append(2)
    list.append(3)
    list.append(4)
    list.print()
    list.insert(5, -1)
    list.print()
} catch(err: any) {
    console.log('Error: ', err?.message)
}