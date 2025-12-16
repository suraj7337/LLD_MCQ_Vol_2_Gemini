// Data structure for the quiz: 25 questions focused on Chapter 18: Design a Library Management System
const chapter_18_quiz_data = [
    // --- CHAPTER 18: DESIGN A LIBRARY MANAGEMENT SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern for Item Status
    {
        q: "The different statuses of a specific `BookItem` copy (e.g., AVAILABLE, LOANED, LOST, RESERVED) are best managed using which design pattern?",
        options: ["Decorator Pattern", "State Pattern", "Bridge Pattern", "Flyweight Pattern"],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q2: Concurrency Control (Checkout)
    {
        q: "To ensure that two library clerks do not simultaneously check out the same physical `BookItem` copy, the `LendingService` must use:",
        options: ["A simple `while` loop.", "A Lock, Mutex, or transactional mechanism around the item status update.", "Asynchronous file writing.", "A global counter."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q3: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the primary responsibility of the `FineCalculator` class should be:",
        options: ["Managing user login and authentication.", "Calculating overdue fees based on policy and loan duration.", "Sending notification emails to members.", "Managing the inventory of all books."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q4: Design Pattern for Search Strategy
    {
        q: "If the system needs to support multiple search methods (e.g., search by Title, search by Author, search by ISBN), the search logic is best implemented using the:",
        options: ["Chain of Responsibility Pattern", "Strategy Pattern", "Template Method Pattern", "Decorator Pattern"],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q5: Data Structure for Catalog Access
    {
        q: "For efficient, low-latency lookup of a specific book by its `ISBN`, the `Catalog` component should use which data structure?",
        options: ["A simple Stack.", "A Hash Map (Dictionary) mapping ISBN to Book entity.", "A doubly linked list.", "A Max Heap."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q6: Dependency Inversion Principle (DIP)
    {
        q: "The `LendingService` should depend on an `INotificationService` interface rather than a concrete `SMTPEmailService` class for overdue reminders. This adheres to:",
        options: ["Law of Demeter", "Dependency Inversion Principle (DIP)", "High Coupling", "Liskov Substitution Principle (LSP) violation"],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q7: Open-Closed Principle (OCP - Fine Policy)
    {
        q: "To introduce a new fine calculation policy (e.g., daily fine vs. flat rate) without modifying the core `LendingService`, the fine calculation logic should be modeled using the:",
        options: ["Strategy Pattern and OCP.", "Singleton Pattern.", "Memento Pattern.", "Facade Pattern."],
        answerIndex: 0,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q8: Design Pattern for Item Reservation
    {
        q: "When an item becomes available, all waiting users must be notified in queue order. This decoupled, event-driven communication for reservations is achieved using the:",
        options: ["Adapter Pattern", "Observer Pattern (or Pub/Sub)", "Command Pattern", "Builder Pattern"],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q9: Command Pattern Use Case
    {
        q: "The complex action of checking out a book, which involves status updates, log entries, and due date calculation, should be encapsulated as `ICommand` objects primarily to support:",
        options: ["The Decorator Pattern.", "Centralized logging, audit trails, and potential rollback/undo functionality.", "Immediate database deletion.", "Simple UI rendering."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q10: Liskov Substitution Principle (LSP)
    {
        q: "If `Magazine` and `DVD` are subclasses of `LibraryItem`, LSP ensures that any function designed to operate on a base `LibraryItem` (e.g., `calculateRentalDuration(LibraryItem)`) will work correctly with a `Magazine` instance, provided:",
        options: ["The magazine has fewer pages.", "The subclass adheres to the base class's contract for expected methods.", "The system runs on a cloud server.", "It uses a different classification system."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q11: Facade Pattern
    {
        q: "The `UserInteractionService` can provide a single, simplified method like `handleReturn(itemId)` that internally coordinates `LendingService`, `FineCalculator`, and `InventoryManager`. This organizational pattern is the:",
        options: ["Factory Pattern", "Facade Pattern", "Proxy Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q12: Singleton Justification
    {
        q: "The `LibraryPolicy` component, storing system-wide rules like maximum loan period and max number of items per member, should typically be implemented as a Singleton because:",
        options: ["It makes the class inheritable.", "It ensures only one global, consistent source of configuration for lending rules.", "It guarantees high availability.", "It prevents books from being lost."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q13: Data Modeling (Loan Entity)
    {
        q: "The `Loan` entity, representing an active checkout, must minimally include references (IDs) to:",
        options: ["The library's financial budget.", "The `BookItem` copy, the `Member`, checkout date, and due date.", "The entire product catalog.", "The author's biography."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q14: Interface Segregation Principle (ISP)
    {
        q: "If the `ILibrarianFunctions` interface includes `checkOutItem()` (for desk staff) and `archivePastLoans()` (only for maintenance scripts), ISP suggests separating it into interfaces such as:",
        options: ["`IDeskOperations` and `IMaintenanceOperations`.", "`IMember` and `IItem`.", "`ILoan` and `IFine`.", "`IConfiguration` and `IReport`."],
        answerIndex: 0,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q15: Builder Pattern Use Case
    {
        q: "The creation of a complex, data-rich object like `CatalogEntry` (involving title, author list, ISBN, multiple publishers, and summary) is best managed using the:",
        options: ["Prototype Pattern", "Builder Pattern", "Interpreter Pattern", "Strategy Pattern"],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q16: Data Modeling (Reservation Queue)
    {
        q: "If multiple members reserve the same popular book, the `Reservation` mechanism needs to track users in sequential order. Which data structure is ideal for this?",
        options: ["A Hash Map.", "A FIFO Queue of `Member` IDs.", "A simple Stack.", "A binary search tree."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q17: Concurrency (Reservation)
    {
        q: "When a reserved item is returned, why is it critical that the operation to assign it to the next member in the queue is atomic?",
        options: ["To avoid network latency.", "To ensure the item is claimed by exactly one waiting member, preventing simultaneous claims or missed notifications.", "To simplify the UI.", "To increase the system's storage capacity."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q18: Decorator Pattern for User Privileges
    {
        q: "To dynamically augment a base `Member` object with temporary privileges (e.g., adding `ExtendedLoanFeature` or `PriorityAccessFeature`), which pattern provides the most flexible LLD approach?",
        options: ["Chain of Responsibility Pattern", "Decorator Pattern", "State Pattern", "Singleton Pattern"],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Hard"
    },

    // Q19: Factory Method Use Case
    {
        q: "A `MemberFactory` is used by the `MembershipService` to create the appropriate `Member` object type (e.g., `StudentMember`, `FacultyMember`, `ExternalMember`) based on subscription input. This adheres to:",
        options: ["The Memento Pattern.", "The Open-Closed Principle (OCP).", "The Adapter Pattern.", "The Observer Pattern."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q20: Error Handling (Over-Limit)
    {
        q: "If a member attempts to check out an item that would exceed their allowed maximum loan limit, the `LendingService` should:",
        options: ["Automatically increase the limit for the member.", "Throw a specific `LoanLimitExceededException` or return a corresponding error code.", "Ignore the request silently.", "Cancel all their existing loans."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q21: Abstraction (IAuthentication)
    {
        q: "Defining an `IAuthentication` interface (implemented by `LDAPAuth` and `OAuthProvider`) allows the `MembershipService` to verify credentials uniformly. This is an example of:",
        options: ["Tight coupling.", "Polymorphism and Abstraction.", "SRP violation.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q22: Chain of Responsibility Use Case
    {
        q: "The loan eligibility check pipeline (Check Fine Status -> Check Loan Limit -> Check Item Availability) can be modeled as a sequence of handlers using the:",
        options: ["Factory Pattern", "Chain of Responsibility Pattern", "Observer Pattern", "State Pattern"],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q23: Encapsulation (Member PII)
    {
        q: "Sensitive `Member` data, such as contact information and home address, must be stored as private fields, accessible only through controlled, secure methods. This principle is:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "LSP Violation"],
        answerIndex: 2,
        chapter: "18: Design a Library Management System",
        difficulty: "Easy"
    },

    // Q24: Data Structure for Overdue Items
    {
        q: "To efficiently process daily notifications for overdue items based on their return date, the system needs to access loans ordered by their `dueDate`. The structure used for reporting should ideally be a:",
        options: ["Singly Linked List.", "Sorted List/Array or a Max Heap keyed by due date.", "Stack.", "Hash Map."],
        answerIndex: 1,
        chapter: "18: Design a Library Management System",
        difficulty: "Medium"
    },

    // Q25: Modeling Book vs. BookItem (Flyweight)
    {
        q: "The core `Book` entity (containing title, author, ISBN) holds common, invariant data, while `BookItem` represents a specific, physical copy. This separation saves memory and is an application of the:",
        options: ["Flyweight Pattern", "Bridge Pattern", "Adapter Pattern", "Composite Pattern"],
        answerIndex: 0,
        chapter: "18: Design a Library Management System",
        difficulty: "Hard"
    }
];

export { chapter_18_quiz_data };