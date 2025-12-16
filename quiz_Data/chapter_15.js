// Data structure for the quiz: 25 questions focused on Chapter 15: Design an Online Auction System
const chapter_15_quiz_data = [
    // --- CHAPTER 15: DESIGN AN ONLINE AUCTION SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern for Lifecycle
    {
        q: "The different phases of an auction (e.g., Scheduled, Active, Expired, Closed, Sold) are best managed using which design pattern?",
        options: ["Builder Pattern", "Strategy Pattern", "State Pattern", "Adapter Pattern"],
        answerIndex: 2,
        chapter: "15: Design an Online Auction System",
        difficulty: "Easy"
    },

    // Q2: Real-time Updates
    {
        q: "Which design pattern is essential for instantly notifying all active bidders and watchers when a new highest bid is placed, ensuring real-time UI updates?",
        options: ["Factory Pattern", "Observer Pattern (or Pub/Sub)", "Command Pattern", "Chain of Responsibility Pattern"],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Easy"
    },

    // Q3: Concurrency Control (Bidding)
    {
        q: "To prevent race conditions when two users submit a new bid simultaneously on the same item, which mechanism is mandatory within the critical section of the `BiddingEngine`?",
        options: ["A simple `setTimeout` function.", "A Read-Only Database replica.", "A Lock, Mutex, or transactional update mechanism (e.g., Optimistic Locking).", "Asynchronous file writing."],
        answerIndex: 2,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q4: Data Structure for Bids
    {
        q: "Which data structure is most appropriate for the `Auction` entity to efficiently track and retrieve the history of all bids and identify the current highest bid?",
        options: ["A simple Stack.", "A Hash Set.", "A Time-sorted List/Array or a Max Heap for quick highest bid access.", "A Singly Linked List."],
        answerIndex: 2,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q5: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the logic responsible for checking if a bid meets the minimum increment or reserve price should be isolated into a component like the:",
        options: ["`User` class.", "`InventoryManager`.", "`BidValidator` or `BiddingRuleStrategy`.", "`NotificationService`."],
        answerIndex: 2,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q6: Open-Closed Principle (OCP - Bidding Rules)
    {
        q: "If the system introduces a new type of bidding rule (e.g., minimum starting bid based on category) without changing the core `BiddingEngine` class, this extension is best achieved using the:",
        options: ["Bridge Pattern", "Strategy Pattern", "Memento Pattern", "Decorator Pattern"],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q7: Command Pattern Use Case
    {
        q: "The action of placing a bid should be encapsulated as a Command object (`PlaceBidCommand`) primarily to support:",
        options: ["The Singleton Pattern.", "A centralized validation pipeline, audit logging, and transactional history.", "Immediate deletion of the item.", "Simple UI rendering."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q8: Decoupling (DIP)
    {
        q: "The `SettlementService` (responsible for post-auction cleanup) should interact with the user's account via an `IAccountingService` interface rather than a concrete `LegacyBillingSystem` class. This adheres to:",
        options: ["High Coupling", "Dependency Inversion Principle (DIP)", "Liskov Substitution Principle (LSP) violation", "Law of Demeter"],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q9: Modeling Item vs. Auction
    {
        q: "The LLD should maintain separate `Item` and `Auction` entities primarily because:",
        options: ["The item is always deleted after the auction.", "An item can be linked to multiple past, present, or future auctions (reusability).", "The user needs to download the item.", "It prevents real-time bidding."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Easy"
    },

    // Q10: Data Modeling (Bid Entity)
    {
        q: "A `Bid` entity, required for historical tracking and auditing, must minimally include:",
        options: ["The bidder's favorite color.", "The Bidder ID, Auction ID, Bid Amount, and Timestamp.", "The entire product description.", "The system's IP address."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Easy"
    },

    // Q11: Singleton Justification
    {
        q: "The `AuctionScheduler` component, responsible for monitoring all auctions and triggering the transition from `Active` to `Closed` state based on time, should typically be implemented as a Singleton because:",
        options: ["It ensures only one centralized timing mechanism controls all auction expirations.", "It allows multiple scheduling systems to run concurrently.", "It guarantees high availability.", "It makes the class inheritable."],
        answerIndex: 0,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q12: Modeling Auction Time Extension
    {
        q: "The logic that extends an auction's time (e.g., by 2 minutes) when a bid is placed near the end should reside within the:",
        options: ["`NotificationService`.", "`AuctionState` machine's transition logic or a dedicated `TimePolicy`.", "`User` profile.", "`Item` description."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q13: Interface Segregation Principle (ISP)
    {
        q: "If the monolithic `IAuctionManagement` interface includes `placeBid()` (for clients) and `suspendAuction()` (only for admins), ISP suggests separating it into interfaces such as:",
        options: ["`IUser` and `IAdmin`.", "`IAuctionClient` and `IAuctionOperator`.", "`IBid` and `IItem`.", "`IScheduler` and `IObserver`."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q14: Façade Pattern for Listing
    {
        q: "To simplify the complex process of listing a new item (upload images, set rules, register item, schedule auction) into a single API call, the LLD should use the:",
        options: ["Decorator Pattern", "Facade Pattern", "Proxy Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q15: Error Handling (Bid Validation)
    {
        q: "If the `BidValidator` determines that a submitted bid is below the required minimum increment, the `BiddingEngine` should:",
        options: ["Automatically increase the bid to the correct amount.", "Log the error and return a specific validation failure message to the client.", "Accept the bid silently.", "Start a new auction."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Easy"
    },

    // Q16: Data Modeling for Item Catalog Search
    {
        q: "For efficient, low-latency searching and filtering of items by category, keyword, and seller, the underlying inventory data should be indexed using a structure optimized for full-text and categorical queries, such as a:",
        options: ["Simple FIFO Queue.", "Search Index (e.g., inverted index or specialized database index).", "Stack.", "Linked List."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Hard"
    },

    // Q17: OOPS Principle for Bidding Access
    {
        q: "The current highest bid amount and bidder ID should be private fields within the `Auction` class, accessible only via controlled public getters/setters. This enforces:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "Abstraction Violation"],
        answerIndex: 2,
        chapter: "15: Design an Online Auction System",
        difficulty: "Easy"
    },

    // Q18: Builder Pattern Use Case
    {
        q: "The creation of a complex, configurable entity like `AuctionItem` (involving title, description, images, starting price, reserve price, shipping options) is best managed using the:",
        options: ["Prototype Pattern", "Builder Pattern", "Interpreter Pattern", "Strategy Pattern"],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q19: Liskov Substitution Principle (LSP)
    {
        q: "If `EnglishAuction` and `DutchAuction` inherit from the base `Auction` class, LSP ensures the `AuctionService` can process both types correctly, provided the subclasses fulfill the base class's contract for methods like `closeAuction()`:",
        options: ["Regardless of whether they use the same database.", "By adhering to the contract's expected input/output and behavior.", "Only if they use the same time extension policy.", "Only if they are both active simultaneously."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q20: Factory Method Use Case
    {
        q: "A `NotificationFactory` is used by the `NotificationService` to create the appropriate notification object (e.g., `EmailNotification` or `SMSNotification`) based on the user's preference. This adheres to:",
        options: ["The Memento Pattern.", "The Open-Closed Principle (OCP).", "The Decorator Pattern.", "The Observer Pattern."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q21: Abstraction (IUser Interface)
    {
        q: "Defining an `IUser` interface (implemented by `Buyer` and `Seller`) allows the core system to interact with user accounts uniformly, regardless of their role-specific attributes. This is an example of:",
        options: ["Tight coupling.", "Polymorphism and Abstraction.", "SRP violation.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Easy"
    },

    // Q22: Data Structure for Seller's Listings
    {
        q: "To quickly list all active auctions for a specific seller, the system needs an optimized index or map linking:",
        options: ["Item Title -> Seller ID.", "Seller ID -> List of Auction IDs.", "Bidder ID -> Seller ID.", "Timestamp -> Auction ID."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Easy"
    },

    // Q23: Concurrency (Closing Auction)
    {
        q: "When the `AuctionScheduler` attempts to transition an auction to the `Closed` state, the update must be performed with transactional integrity, often requiring the use of:",
        options: ["A separate, read-only worker thread.", "A lock or database transaction to ensure only one process finalizes the winning bid/status.", "A global variable update.", "Asynchronous logging."],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q24: Modeling Reserve Price Logic
    {
        q: "The `ReservePricePolicy` should define the logic for checking if the highest bid is equal to or greater than the hidden reserve price. This policy is executed during the:",
        options: ["Initial listing phase.", "Bidding phase (live).", "Auction closing/settlement phase.", "User authentication phase."],
        answerIndex: 2,
        chapter: "15: Design an Online Auction System",
        difficulty: "Medium"
    },

    // Q25: Chain of Responsibility Use Case
    {
        q: "The pipeline of checks applied to every submitted bid (Check Minimum Increment -> Check Reserve Price -> Check User Status) can be modeled sequentially using the:",
        options: ["Factory Pattern", "Chain of Responsibility Pattern", "Observer Pattern", "State Pattern"],
        answerIndex: 1,
        chapter: "15: Design an Online Auction System",
        difficulty: "Hard"
    }
];

export { chapter_15_quiz_data };