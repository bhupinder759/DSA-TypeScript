/* 
Design a HashMap without using any built-in hash table libraries.

Implement the MyHashMap class:

MyHashMap() initializes the object with an empty map.
void put(int key, int value) inserts a (key, value) pair into the HashMap. If the key already exists in the map, update the corresponding value.
int get(int key) returns the value to which the specified key is mapped, or -1 if this map contains no mapping for the key.
void remove(key) removes the key and its corresponding value if the map contains the mapping for the key.
 

Example 1:

Input
["MyHashMap", "put", "put", "get", "get", "put", "get", "remove", "get"]
[[], [1, 1], [2, 2], [1], [3], [2, 1], [2], [2], [2]]
Output
[null, null, null, 1, -1, null, 1, null, -1]

Explanation
MyHashMap myHashMap = new MyHashMap();
myHashMap.put(1, 1); // The map is now [[1,1]]
myHashMap.put(2, 2); // The map is now [[1,1], [2,2]]
myHashMap.get(1);    // return 1, The map is now [[1,1], [2,2]]
myHashMap.get(3);    // return -1 (i.e., not found), The map is now [[1,1], [2,2]]
myHashMap.put(2, 1); // The map is now [[1,1], [2,1]] (i.e., update the existing value)
myHashMap.get(2);    // return 1, The map is now [[1,1], [2,1]]
myHashMap.remove(2); // remove the mapping for 2, The map is now [[1,1]]
myHashMap.get(2);    // return -1 (i.e., not found), The map is now [[1,1]]
*/

class Node {
  key: number;
  value: number;
  next: Node | null;

  constructor(key: number, value: number) {
    this.key = key;
    this.value = value;
    this.next = null;
  }
}

class MyHashMap {
  private buckets: (Node | null)[];
  private size: number;

  constructor() {
    this.size = 1000;
    this.buckets = new Array(this.size).fill(null);
  }

  private hash(key: number): number {
    return key % this.size;
  }

  put(key: number, value: number): void {
    const index = this.hash(key);

    let curr = this.buckets[index];

    while (curr !== null) {
      if (curr.key === key) {
        curr.value = value;
        return;
      }

      curr = curr.next;
    }

    const newNode = new Node(key, value);

    newNode.next = this.buckets[index];
    this.buckets[index] = newNode;
  }

  get(key: number): number {
    const index = this.hash(key);

    let curr = this.buckets[index];

    while (curr !== null) {
      if (curr.key === key) {
        return curr.value;
      }

      curr = curr.next;
    }

    return -1;
  }

  remove(key: number): void {
    const index = this.hash(key);

    let curr = this.buckets[index];
    let prev: Node | null = null;

    while (curr !== null) {
      if (curr.key === key) {
        if (prev === null) {
          this.buckets[index] = curr.next;
        } else {
          prev.next = curr.next;
        }

        return;
      }

      prev = curr;
      curr = curr.next;
    }
  }
}


export {}; // file ko module banata hai, taaki dusri files se naam clash na ho
