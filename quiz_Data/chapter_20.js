// Data structure for the quiz: 25 questions focused on Chapter 20: Design Restaurant Management System
const chapter_20_quiz_data = [
    // --- CHAPTER 20: DESIGN RESTAURANT MANAGEMENT SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern for Order Status
    {
        q: "The various stages of an `Order` (e.g., PENDING, PREPARING, READY, SERVED, PAID) should be modeled using which design pattern to manage transitions cleanly?",
        options: ["Decorator Pattern", "State Pattern", "Bridge Pattern", "Flyweight Pattern"],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q2: Concurrency Control (Table Reservation)
    {
        q: "To prevent two hostesses from assigning the same table to different parties simultaneously, the `ReservationService` must implement:",
        options: ["Asynchronous logging.", "A Lock, Mutex, or transactional mechanism around the table status update.", "A simple array of available tables.", "Checking availability only once per hour."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q3: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the primary responsibility of the `KitchenDisplaySystem` (KDS) class should be:",
        options: ["Processing guest payments and checking inventory levels.", "Managing the lifecycle of orders in the kitchen (e.g., marking items as started/done) and displaying them to chefs.", "Managing employee shift schedules.", "Handling external loyalty program integrations."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q4: Design Pattern for Order Processing
    {
        q: "If the total bill calculation involves multiple, interchangeable steps (e.g., applying `LoyaltyDiscount` or `SeasonalPromotion`), the application of these rules should use the:",
        options: ["Prototype Pattern", "Strategy Pattern", "Template Method Pattern", "Chain of Responsibility Pattern"],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q5: Data Structure for Menu Lookup
    {
        q: "To efficiently retrieve a `MenuItem` object based on its unique `itemID` (e.g., 'B001'), the core menu component should utilize a:",
        options: ["Max Heap.", "Hash Map (Dictionary) mapping ID to MenuItem.", "Simple Stack.", "Singly Linked List."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q6: Dependency Inversion Principle (DIP)
    {
        q: "The `BillingService` should depend on an `IPaymentGateway` interface rather than a concrete `StripeGateway` class. This practice enforces:",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "High Coupling", "Law of Demeter"],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q7: Open-Closed Principle (OCP - Order Types)
    {
        q: "To introduce a new order type (e.g., `TakeoutOrder`) without modifying the core `OrderProcessor` component, the specific handling logic should be modeled using:",
        options: ["Strategy Pattern and OCP (e.g., IOrderType interface).", "Singleton Pattern.", "Facade Pattern.", "Memento Pattern."],
        answerIndex: 0,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q8: Design Pattern for Service Notifications
    {
        q: "When a chef marks an item as 'READY' in the KDS, the `WaiterManager` must be instantly alerted to deliver the food. This decoupled communication uses the:",
        options: ["Adapter Pattern", "Observer Pattern (or Pub/Sub)", "Command Pattern", "Builder Pattern"],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q9: Command Pattern Use Case
    {
        q: "The action of 'placing a new order,' which involves complex, auditable steps (inventory deduction, KDS transmission, logging), should be encapsulated as an `ICommand` object primarily to support:",
        options: ["The Decorator Pattern.", "Transactional integrity, logging, and easy support for order cancellation/undo.", "Immediate database deletion.", "Simple UI rendering."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q10: Liskov Substitution Principle (LSP)
    {
        q: "If `Appetizer` is a subclass of `MenuItem`, LSP ensures that any function designed to operate on a `MenuItem` object (e.g., `checkPrepTime(MenuItem)`) will work correctly with an `Appetizer` instance, provided:",
        options: ["The appetizer is served hot.", "The subclass does not violate the core contract or expected behavior of the base class.", "The kitchen is fully staffed.", "It costs less than the entrée."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q11: Facade Pattern
    {
        q: "The `OrderService` can provide a single, simplified method like `submitOrder(details)` that internally coordinates `InventoryManager`, `PricingEngine`, and `KDSCommunicator`. This pattern is the:",
        options: ["Factory Pattern", "Facade Pattern", "Proxy Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q12: Singleton Justification
    {
        q: "The `RestaurantConfiguration` object, storing static data like VAT rate, service charge percentage, and operating hours, should typically be implemented as a Singleton because:",
        options: ["It prevents the class from being inherited.", "It ensures only one global source of truth for fixed, system-wide configuration settings.", "It guarantees high availability.", "It makes the class non-inheritable."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q13: Data Modeling (Order Item Entity)
    {
        q: "An `OrderItem` entity, representing a single line on an order, must minimally include references to:",
        options: ["The employee's login credentials.", "The `MenuItem` ID, the `quantity`, and any applied `customizations`.", "The entire list of all ingredients in the restaurant.", "The competitor's menu prices."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q14: Interface Segregation Principle (ISP)
    {
        q: "If the `IRestaurantStaff` interface includes `takeTableOrder()` (for Waiters) and `updateIngredientStock()` (only for Inventory Managers), ISP suggests separating it into interfaces such as:",
        options: ["`IWaiterOperations` and `IInventoryOperations`.", "`ITable` and `IOrder`.", "`IBill` and `IPayment`.", "`IConfiguration` and `IReport`."],
        answerIndex: 0,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q15: Builder Pattern Use Case
    {
        q: "The creation of a highly customized `MenuItem` (e.g., a pizza order with different crust types, multiple toppings, and special instructions) is best managed using the:",
        options: ["Prototype Pattern", "Builder Pattern", "Interpreter Pattern", "Strategy Pattern"],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q16: Data Structure for KDS Queue
    {
        q: "To ensure that food items are prepared in the correct sequence (typically FIFO) within the kitchen, the `KDS` component relies on a structure optimized for ordered processing, such as a:",
        options: ["Singly Linked List.", "FIFO Queue or Priority Queue (by time).", "Stack.", "Hash Map."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q17: Concurrency (Inventory Deduction)
    {
        q: "Why must the deduction of ingredients from the `Inventory` be atomic when an order is placed?",
        options: ["To avoid network latency.", "To ensure the ingredient count is updated synchronously, preventing the sale of items for which ingredients are exhausted.", "To simplify the UI.", "To increase the system's storage capacity."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q18: Decorator Pattern for Customization
    {
        q: "To dynamically add special instructions or modifiers (e.g., 'Extra Sauce +$1.00' or 'Substitute Side +$2.50') to a base `OrderItem` cost, the LLD should employ the:",
        options: ["Chain of Responsibility Pattern", "Decorator Pattern", "State Pattern", "Singleton Pattern"],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Hard"
    },

    // Q19: Factory Method Use Case
    {
        q: "A `TableFactory` is used by the `HostessManager` to create the appropriate `Table` object type (e.g., `TwoPersonTable`, `Booth`, `OutdoorSeating`) based on the floor plan. This adheres to:",
        options: ["The Memento Pattern.", "The Open-Closed Principle (OCP).", "The Adapter Pattern.", "The Observer Pattern."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q20: Error Handling (Ingredient Shortage)
    {
        q: "If the `OrderService` attempts to place an order but the `InventoryManager` reports a shortage of a key ingredient, the service should:",
        options: ["Automatically substitute a cheaper ingredient.", "Throw a specific `IngredientShortageException` or return an item unavailability error.", "Ignore the request silently.", "Block the user from ordering anything."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q21: Abstraction (IReportingTool)
    {
        q: "Defining an `IReportingTool` interface (implemented by `DailySalesReporter` and `EndOfMonthSummarizer`) allows the `ReportManager` to generate output uniformly. This is an example of:",
        options: ["Tight coupling.", "Polymorphism and Abstraction.", "SRP violation.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q22: Chain of Responsibility Use Case
    {
        q: "The order placement validation pipeline (Check Inventory -> Check Order Limit -> Check Time of Day Restrictions) can be modeled as a sequence of handlers using the:",
        options: ["Factory Pattern", "Chain of Responsibility Pattern", "Observer Pattern", "State Pattern"],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Medium"
    },

    // Q23: Encapsulation (Table Occupancy)
    {
        q: "The raw `isOccupied` status of a `Table` entity must be stored as a private field, accessible only through controlled methods like `assignTable()` and `clearTable()`. This principle is:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "LSP Violation"],
        answerIndex: 2,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q24: Data Structure for Table Location
    {
        q: "To allow the `WaiterManager` to quickly locate the table associated with a service request using the `TableID`, the `FloorPlan` component should rely on a:",
        options: ["Singly Linked List.", "Hash Map (Dictionary) using Table ID as the key.", "Stack.", "Max Heap."],
        answerIndex: 1,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Easy"
    },

    // Q25: Modeling Menu Item vs. Order Item (Flyweight)
    {
        q: "The core `MenuItem` entity (containing name, base price, ingredients) holds common data, while `OrderItem` represents a specific instance with modifications and quantity. This separation saves memory and is an application of the:",
        options: ["Flyweight Pattern", "Bridge Pattern", "Adapter Pattern", "Composite Pattern"],
        answerIndex: 0,
        chapter: "20: Design Restaurant Management System",
        difficulty: "Hard"
    }
];

export { chapter_20_quiz_data };