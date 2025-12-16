// Data structure for the quiz: 25 questions focused on Chapter 12: Design Pub Sub System
const chapter_12_quiz_data = [
    // --- CHAPTER 12: DESIGN PUB SUB SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern
    {
        q: "The Publish-Subscribe system fundamentally implements which design pattern to decouple publishers (Subjects) from subscribers (Observers)?",
        options: ["Factory Pattern", "Adapter Pattern", "Observer Pattern", "Strategy Pattern"],
        answerIndex: 2,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q2: SRP - Broker Role
    {
        q: "In a Pub/Sub system, the central component (Broker or Service) adheres to SRP by primarily focusing on which two responsibilities?",
        options: ["Message persistence and data processing.", "Message persistence and visualization.", "Message persistence and subscriber management.", "UI rendering and security."],
        answerIndex: 2,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q3: Data Structure for Topic Mapping
    {
        q: "What data structure is essential within the Broker to map a given Topic ID to the list of interested Subscriber objects or their delivery queues?",
        options: ["Singly Linked List", "Hash Map (Dictionary)", "Max Heap", "Stack"],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q4: Concurrency (Publishing)
    {
        q: "If multiple publishers publish messages to the same topic simultaneously, what must the Broker use around the message queue or subscriber list to ensure data integrity?",
        options: ["Asynchronous timers.", "Mutexes, Locks, or atomic operations.", "A separate visualization tool.", "Database indexes."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q5: Decoupling and DIP
    {
        q: "The Broker should interact with all subscribers via a common interface (e.g., `IMessageReceiver`) rather than concrete `EmailSubscriber` or `DatabaseSubscriber` classes. This follows:",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "Single Responsibility Principle (SRP)", "Law of Demeter"],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q6: Design Pattern for Message Filtering
    {
        q: "If the Pub/Sub system supports filtering messages based on content or metadata (e.g., 'only send if price > $100'), the filtering logic applied by the Broker should be implemented using the:",
        options: ["State Pattern", "Strategy Pattern", "Template Method Pattern", "Proxy Pattern"],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q7: Modeling Message Delivery (Asynchronous)
    {
        q: "To prevent a slow subscriber from blocking the entire message delivery process for other subscribers, the Broker should typically deliver messages:",
        options: ["Synchronously in a single thread.", "Using a simple array list.", "Asynchronously, often utilizing a Thread Pool or separate Queues per subscriber.", "Only once a day."],
        answerIndex: 2,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q8: Interface Segregation Principle (ISP)
    {
        q: "If the monolithic `IBroker` interface includes `subscribe()` (for clients) and `runDiagnostics()` (for administrators), ISP suggests separating it into:",
        options: ["`IBrokerClient` and `IBrokerAdmin`.", "`ITopic` and `IMessage`.", "`IPublisher` and `ISubscriber`.", "`IQueue` and `IThread`."],
        answerIndex: 0,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q9: Data Structure for Subscriber Delivery
    {
        q: "To manage messages waiting for delivery to a specific subscriber (ensuring FIFO order), the Broker must allocate a dedicated data structure, most commonly a:",
        options: ["Set.", "Priority Queue.", "FIFO Queue.", "Stack."],
        answerIndex: 2,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q10: Extensibility (OCP - Message Serialization)
    {
        q: "To easily add new message serialization formats (e.g., switching from JSON to Protobuf) without modifying the core `MessageSender` class, the serialization process should be encapsulated using the:",
        options: ["Strategy Pattern and OCP.", "Singleton Pattern.", "Facade Pattern.", "Memento Pattern."],
        answerIndex: 0,
        chapter: "12: Design Pub Sub System",
        difficulty: "Hard"
    },

    // Q11: Message Acknowledgment (ACID/Delivery Guarantees)
    {
        q: "For 'At Least Once' delivery guarantees, the LLD of the subscriber needs to implement which mechanism after successfully processing a message?",
        options: ["A full database backup.", "Sending an explicit acknowledgment (ACK) back to the Broker.", "Deleting the topic.", "A time delay."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q12: Modeling Message Immutability
    {
        q: "The `Message` object, once created by the publisher and received by the Broker, should ideally be designed as immutable. Why is this critical?",
        options: ["To prevent memory overflow.", "To guarantee that all subscribers receive the exact same, untampered content.", "To allow it to be edited by the subscriber.", "To simplify network setup."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q13: Factory Method Use Case
    {
        q: "A `MessageFactory` is useful in the LLD to centralize the creation of `Message` objects, ensuring that all messages are correctly initialized with required metadata like:",
        options: ["The publisher's physical address.", "A unique Message ID and creation timestamp.", "The subscriber's processing speed.", "A random string of characters."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q14: Design Pattern for System Monitoring
    {
        q: "To provide a centralized, simplified interface for administrative tasks like `getTopicStatus(id)` or `pauseDelivery()`, the Broker can wrap its internal complexity using the:",
        options: ["Builder Pattern", "Facade Pattern", "Chain of Responsibility Pattern", "Interpreter Pattern"],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q15: Error Handling (Delivery Failure)
    {
        q: "If a subscriber fails to acknowledge a message after several retries, the Broker's LLD should move the message to a:",
        options: ["New Topic called 'Success'.", "Dead Letter Queue (DLQ).", "Log file that is immediately deleted.", "The main topic's head queue."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q16: Singleton Justification
    {
        q: "The core `PubSubBroker` instance in a single-node setup should typically be a Singleton because:",
        options: ["It prevents the system from running out of memory.", "It represents the single, centralized point of control for all topic and subscription management.", "It automatically handles security.", "It only works with one publisher."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q17: Decoupling Publisher Logic
    {
        q: "Publishers interact with the Broker via a high-level `IPublishingAPI`. This abstraction ensures that the publisher is unaware of how the Broker internally manages messages or subscribers, reinforcing:",
        options: ["High coupling.", "Decoupling.", "SRP violation.", "LSP violation."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q18: Modeling Subscription Details
    {
        q: "A `Subscription` object, managed by the Broker, should minimally store which crucial pieces of information?",
        options: ["The subscriber's home address and bank details.", "The Topic ID, the Subscriber ID, and the current message offset/cursor.", "The entire message history.", "The publisher's IP address."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q19: OCP - Adding New Delivery Modes
    {
        q: "If the system needs to support a new type of message delivery (e.g., real-time WebSockets alongside existing HTTP polling), the LLD should use the Strategy Pattern to define a new `IDeliveryStrategy`, allowing the system to be:",
        options: ["Closed for modification, open for extension.", "Open for modification, closed for extension.", "Always synchronous.", "Highly coupled."],
        answerIndex: 0,
        chapter: "12: Design Pub Sub System",
        difficulty: "Hard"
    },

    // Q20: Threading Model for Subscriber Processing
    {
        q: "To ensure that messages are processed sequentially by a single subscriber, despite potentially rapid message inflow, the subscriber's internal LLD often dedicates a single:",
        options: ["Global variable.", "Database connection.", "Dedicated Worker Thread or Task Executor.", "Static configuration file."],
        answerIndex: 2,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q21: Liskov Substitution Principle (LSP)
    {
        q: "If `IBroker` is implemented by `InMemoryBroker` and `PersistentBroker`, LSP guarantees that the `Publisher` can interact with either implementation without issue, as long as:",
        options: ["The broker is always a singleton.", "The `publish(topic, message)` method signature and behavior remain consistent.", "The broker uses the fastest database available.", "The message is always sent via email."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    },

    // Q22: Chain of Responsibility Use Case
    {
        q: "Before a message is processed by the Broker, it must pass a sequence of checks (e.g., validation, authorization, format checking). This pre-processing pipeline is ideally implemented using the:",
        options: ["Chain of Responsibility Pattern", "Memento Pattern", "Builder Pattern", "Adapter Pattern"],
        answerIndex: 0,
        chapter: "12: Design Pub Sub System",
        difficulty: "Hard"
    },

    // Q23: Encapsulation
    {
        q: "The internal hash map mapping topics to subscriber lists should be kept private within the Broker class. This enforces:",
        options: ["High coupling.", "Encapsulation, protecting the core state from external manipulation.", "The use of inheritance.", "The Dependency Inversion Principle."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q24: Modeling Topic Creation
    {
        q: "The `Topic` object, which manages the name, partition count, and internal storage of messages, should be created and managed by the:",
        options: ["Subscriber directly.", "The `Broker` or a dedicated `TopicManagerService`.", "The Message object itself.", "The `ThreadExecutor`."],
        answerIndex: 1,
        chapter: "12: Design Pub Sub System",
        difficulty: "Easy"
    },

    // Q25: Abstraction (Message Format)
    {
        q: "To ensure the Broker is independent of the message's specific payload content (e.g., JSON or XML), the message passed to `publish()` should typically be treated by the Broker as:",
        options: ["An abstract data type or raw byte array.", "A fixed-size integer.", "A list of all subscribers.", "The Broker's own class instance."],
        answerIndex: 0,
        chapter: "12: Design Pub Sub System",
        difficulty: "Medium"
    }
];

export { chapter_12_quiz_data };