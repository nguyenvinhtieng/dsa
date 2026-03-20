export interface Node<T> {
    value: T;
    next: Node<T>
}

export interface LinkedListType<T> {
    head: Node<T> | null;
    length: number;
}