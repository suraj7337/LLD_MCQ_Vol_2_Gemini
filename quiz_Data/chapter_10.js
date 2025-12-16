// Data structure for the quiz: 25 questions focused on Chapter 10: Design LRU Cache
const chapter_10_quiz_data = [
    // --- CHAPTER 10: DESIGN LRU CACHE (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Data Structure for O(1) Lookup
    {
        q: "What data structure is essential for an LRU Cache to achieve O(1) average time complexity for the `get(key)` operation?",
        options: ["Max Heap", "Doubly Linked List (DLL)", "Hash Map (Dictionary)", "Binary Search Tree (BST)"],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q2: Core Data Structure for O(1) Reordering
    {
        q: "What data structure is essential for an LRU Cache to achieve O(1) time complexity for reordering elements (moving an accessed item to the most recently used position)?",
        options: ["Array List", "Singly Linked List", "Doubly Linked List (DLL)", "Stack"],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q3: Time Complexity Requirement (Get)
    {
        q: "The standard low-level design goal for both `get(key)` and `put(key, value)` operations in an LRU Cache is a time complexity of:",
        options: ["O(log N)", "O(N)", "O(1)", "O(N^2)"],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q4: LRU Rule Implementation
    {
        q: "In a Doubly Linked List implementation, where is the most recently accessed or inserted node always placed?",
        options: ["At the tail (LRU position)", "In the middle of the list", "At the head (MRU position)", "In a separate FIFO queue"],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q5: Eviction Logic
    {
        q: "When the cache reaches its maximum capacity, which position in the Doubly Linked List is the node removed from to ensure the Least Recently Used (LRU) policy is enforced?",
        options: ["The head of the list", "The tail of the list", "A random position", "The middle of the list"],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q6: Hash Map Content
    {
        q: "What exactly does the Hash Map store in the LRU Cache LLD?",
        options: ["Key and Value pairs directly.", "Key and the Node object (reference/pointer) in the DLL.", "Key and the eviction time.", "Key and the access frequency count."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q7: Concurrency Mechanism
    {
        q: "In a multi-threaded environment, what mechanism is mandatory around the critical sections (accessing or modifying the Hash Map and DLL) to prevent race conditions?",
        options: ["Using an asynchronous loop.", "Implementing a Mutex or Lock.", "Using global variables.", "Setting a maximum cache size."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q8: Node Structure
    {
        q: "A `CacheNode` class designed for the LRU Cache's Doubly Linked List must minimally contain:",
        options: ["Only the value.", "Key, value, and a reference to the head.", "Key, value, and references to previous and next nodes.", "Only the access timestamp."],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q9: Handling a `get` Hit
    {
        q: "When a `get(key)` operation successfully finds the key (a 'cache hit'), what subsequent operation must be performed on the corresponding node to maintain LRU order?",
        options: ["Delete the node from the DLL.", "Update the node's value.", "Move the node to the MRU position (head).", "Swap it with the tail node."],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q10: Handling a `put` Update
    {
        q: "If `put(key, value)` is called and the key already exists, what are the two necessary steps in sequence?",
        options: ["Evict the tail, then update value.", "Update the value, then move the node to the head.", "Move the node to the tail, then update the value.", "Do nothing, the cache is full."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q11: Role of Dummy Nodes
    {
        q: "The use of dummy 'head' and 'tail' nodes in the Doubly Linked List simplifies the LLD primarily by:",
        options: ["Preventing stack overflow errors.", "Eliminating edge case checks for null pointers (i.e., list empty or single node).", "Increasing cache size.", "Enforcing thread safety."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q12: SRP and Component Separation
    {
        q: "To adhere to SRP, the logic for linking/unlinking nodes (like `removeNode()` or `addToHead()`) should ideally be encapsulated within:",
        options: ["The `LRUCache` class.", "A separate `DoublyLinkedList` helper class.", "The `CacheNode` class.", "The Hash Map."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q13: Cache Miss Handling
    {
        q: "If `get(key)` results in a 'cache miss', what is the immediate expected return value of the function?",
        options: ["The value associated with the tail node.", "Null, or a designated 'not found' value (-1).", "The most recently used value.", "A new empty node."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q14: Dependency Inversion Principle (DIP)
    {
        q: "If the LRU Cache relies on an external logging system to record evictions, DIP suggests that the `LRUCache` class should depend on:",
        options: ["The concrete `ConsoleLogger` class.", "A static `LogUtility` method.", "An abstract `ILogger` interface.", "The size of the cache."],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q15: Eviction Complexity Justification
    {
        q: "Evicting the LRU element is O(1) primarily because the Hash Map stores a direct reference to the node in the DLL, allowing for immediate access and removal, bypassing the need for:",
        options: ["A recursive call.", "An O(N) traversal of the DLL.", "A separate disk operation.", "A database lookup."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q16: Capacity Check Timing
    {
        q: "When a new key/value pair is inserted via `put()`, the capacity check and potential eviction process must occur:",
        options: ["Only after the node is successfully inserted.", "Before the node is created and inserted.", "Asynchronously after the function returns.", "Every time `get()` is called."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q17: Data Structure for Generics
    {
        q: "To make the LRU Cache reusable for various key/value types (e.g., `<String, Image>`, `<Integer, String>`), the `CacheNode` and the Hash Map should be designed using:",
        options: ["Hardcoded types (e.g., only Integer).", "Interfaces or Generics/Templates.", "Global configuration files.", "Static methods."],
        "answerIndex": 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q18: Class Design for Caching Policy
    {
        q: "If the design needs to support swapping caching algorithms (LRU, LFU, FIFO) easily at runtime, the core caching logic should be implemented using the:",
        options: ["Builder Pattern", "Strategy Pattern", "Observer Pattern", "Facade Pattern"],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Hard"
    },

    // Q19: OOPS Principle for Internal Structures
    {
        q: "The Hash Map and Doubly Linked List should be private members of the `LRUCache` class, ensuring that external code cannot directly manipulate these structures. This adheres to:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "Abstraction Violation"],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q20: Handling `put` when full (New Key)
    {
        q: "If `put(key, value)` is called with a brand new key and the cache is full, the correct sequence of high-level operations is:",
        options: ["Evict LRU node, Insert new node at MRU, Update Hash Map.", "Insert new node at MRU, Evict LRU node, Update Hash Map.", "Only evict the LRU node.", "Only insert the new node."],
        answerIndex: 0,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q21: Liskov Substitution Principle (LSP)
    {
        q: "If the `ICache` interface is implemented by `LRUCache` and later by `LFUCache`, LSP ensures that any client code expecting an `ICache` can use either implementation without affecting correctness, provided the core methods like `get()` and `put()` respect the:",
        options: ["O(1) complexity guarantee.", "Original contract and constraints.", "Maximum capacity limit.", "Programming language used."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q22: Cache Monitoring (SRP)
    {
        q: "To prevent the `LRUCache` class from violating SRP, the responsibility of tracking cache hit ratios and eviction counts should be delegated to a dedicated:",
        options: ["`CacheMetricsService` or `CacheMonitor`.", "The core operating system.", "A global counter variable.", "The `CacheNode` class."],
        answerIndex: 0,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q23: Abstraction (ICache Interface)
    {
        q: "Defining an `ICache` interface with only `get(key)` and `put(key, value)` methods is a good LLD practice because it:",
        options: ["Guarantees O(1) performance.", "Hides the internal data structures (DLL and Map) from client code.", "Prevents all concurrency issues.", "Is required by the Java language specification."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    },

    // Q24: Complexity of DLL Removal
    {
        q: "Once a node's reference is obtained from the Hash Map, removing it from the Doubly Linked List takes O(1) time because:",
        options: ["It is always the head node.", "The node contains direct pointers to its previous and next neighbors.", "The cache capacity is small.", "The removal is asynchronous."],
        answerIndex: 1,
        chapter: "10: Design LRU Cache",
        difficulty: "Medium"
    },

    // Q25: Initialization Requirement
    {
        q: "What parameter is absolutely critical to pass during the initialization/construction of the `LRUCache` object?",
        options: ["The default value for keys.", "The connection string to the database.", "The maximum capacity of the cache.", "The user's authentication token."],
        answerIndex: 2,
        chapter: "10: Design LRU Cache",
        difficulty: "Easy"
    }
];

export { chapter_10_quiz_data };