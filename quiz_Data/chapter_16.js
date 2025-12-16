// Data structure for the quiz: 25 questions focused on Chapter 16: Design Hotel Management System
const chapter_16_quiz_data = [
    // --- CHAPTER 16: DESIGN HOTEL MANAGEMENT SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern for Room Status
    {
        q: "The various states of a `Room` (e.g., AVAILABLE, OCCUPIED, DIRTY, MAINTENANCE) should be modeled using which design pattern to manage transitions cleanly?",
        options: ["Decorator Pattern", "State Pattern", "Bridge Pattern", "Flyweight Pattern"],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q2: Concurrency Control (Booking)
    {
        q: "When a customer attempts to book a specific room, what mechanism is mandatory in the `ReservationService` to prevent two concurrent transactions from double-booking the same room?",
        options: ["Using a simple array.", "A Lock, Mutex, or transactional mechanism (e.g., Optimistic Locking).", "Asynchronous logging.", "Checking availability only once a day."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q3: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the `HousekeepingManager` class should primarily be responsible for:",
        options: ["Processing guest payments and checking credit scores.", "Managing room cleanliness status, assigning staff, and generating task lists.", "Managing the hotel's long-term marketing strategy.", "Handling external API integrations."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q4: Design Pattern for Rate Calculation
    {
        q: "If the final room rate depends on multiple factors (e.g., base rate + seasonal surcharge + loyalty discount), the logic for calculating the final price should be implemented using the:",
        options: ["Prototype Pattern", "Strategy Pattern", "Template Method Pattern", "Chain of Responsibility Pattern"],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q5: Data Structure for Availability Lookup
    {
        q: "To efficiently search for room availability across a date range (e.g., check-in to check-out), the system often uses an index optimized for spatial or temporal queries, such as a:",
        options: ["Max Heap.", "B-tree or range-indexed data structure.", "Simple Stack.", "Hash Set."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Hard"
    },

    // Q6: Dependency Inversion Principle (DIP)
    {
        q: "The `BillingService` should depend on an `IPaymentGateway` interface rather than a concrete `PayPalGateway` class. This practice enforces:",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "High Coupling", "Law of Demeter"],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q7: Open-Closed Principle (OCP - Services)
    {
        q: "To introduce a new chargeable guest service (e.g., 'Late Checkout Fee') without modifying the core `GuestBilling` component, the service logic should be modeled using the:",
        options: ["Factory Method and OCP.", "Singleton Pattern.", "Facade Pattern.", "Memento Pattern."],
        answerIndex: 0,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q8: Design Pattern for Notifications
    {
        q: "When a guest checks out, the `FrontDesk` system needs to instantly alert the `HousekeepingManager` component. This decoupled, event-driven communication is achieved using the:",
        options: ["Adapter Pattern", "Observer Pattern (or Pub/Sub)", "Command Pattern", "Builder Pattern"],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q9: Command Pattern Use Case
    {
        q: "The complex actions of Check-In and Check-Out, which involve multiple steps (status update, key issuance, billing start), should be encapsulated as `ICommand` objects primarily to support:",
        options: ["The Decorator Pattern.", "Centralized logging, transactional handling, and potential undo/reversal.", "Simple UI rendering.", "Immediate database deletion."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q10: Liskov Substitution Principle (LSP)
    {
        q: "If `LuxurySuite` is a subclass of `Room`, LSP ensures that any function designed to operate on a `Room` object (e.g., `calculateCleaningCost(Room)`) will work correctly with a `LuxurySuite` instance, provided:",
        options: ["The suite is always on the top floor.", "The subclass does not violate the core contract or expected behavior of the base class.", "The system is a single-threaded application.", "It uses a different type of bed."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q11: Facade Pattern
    {
        q: "The `ReservationManager` can provide a single, simplified method like `createBooking(request)` that internally coordinates `AvailabilityService`, `PricingService`, and `PaymentGateway`. This organizational pattern is the:",
        options: ["Factory Pattern", "Facade Pattern", "Proxy Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q12: Singleton Justification
    {
        q: "The `HotelConfiguration` object, storing static data like number of floors, total rooms, and maximum capacity, should typically be implemented as a Singleton because:",
        options: ["It prevents the hotel from being too big.", "It ensures only one global source of truth for fixed, system-wide settings.", "It guarantees high availability.", "It makes the class non-inheritable."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q13: Data Modeling (Booking Entity)
    {
        q: "The `Booking` entity, representing a confirmed reservation, must minimally include references (IDs) to:",
        options: ["The maintenance schedule of all rooms.", "The `Room`, `Guest`, check-in/out dates, and the final reserved price.", "The entire source code of the application.", "The competitor's pricing model."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q14: Interface Segregation Principle (ISP)
    {
        q: "If the `IStaffSystem` interface includes `checkInGuest()` and `managePayroll()`, ISP suggests separating it into interfaces such as:",
        options: ["`IFrontDesk` and `IHRManager`.", "`IGuest` and `IRoom`.", "`IBooking` and `IPayment`.", "`IConfiguration` and `IReport`."],
        answerIndex: 0,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q15: Builder Pattern Use Case
    {
        q: "The creation of a highly detailed, multi-step object like `ReservationRequest` (which may involve multiple guests, special notes, and preferences) is best managed using the:",
        options: ["Prototype Pattern", "Builder Pattern", "Interpreter Pattern", "Strategy Pattern"],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q16: Data Modeling (Guest Entity)
    {
        q: "The `Guest` entity, representing the customer, should include attributes like:",
        options: ["Hotel's revenue history.", "Personal identifiable information (PII) like name, contact, and potentially encrypted payment reference.", "The cleaning status of their room.", "The price of the minibar items."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q17: Concurrency (Status Update)
    {
        q: "Why must the update to the `Room` status be atomic when a check-in is processed?",
        options: ["To avoid network latency.", "To ensure that the room is immediately marked as OCCUPIED and cannot be double-booked by another front desk agent.", "To simplify the UI.", "To increase the system's overall speed."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q18: Decorator Pattern for Amenities
    {
        q: "To dynamically add costs and features for optional amenities to a base room rate (e.g., adding `WithBreakfast` and `WithSpaAccess` features), which pattern provides the most flexible LLD approach?",
        options: ["Chain of Responsibility Pattern", "Decorator Pattern", "State Pattern", "Singleton Pattern"],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Hard"
    },

    // Q19: Factory Method Use Case
    {
        q: "A `RoomFactory` is used by the `InventoryManager` to create the appropriate `Room` object type (e.g., `SingleRoom`, `DoubleRoom`, `ExecutiveSuite`) based on category input. This adheres to:",
        options: ["The Memento Pattern.", "The Open-Closed Principle (OCP).", "The Adapter Pattern.", "The Observer Pattern."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q20: Error Handling (Non-Availability)
    {
        q: "If a user requests a room type that is unavailable for their chosen dates, the `ReservationService` should:",
        options: ["Automatically reserve a different room type.", "Throw a specific `RoomUnavailableException` or return a corresponding error code.", "Ignore the request silently.", "Block the user's account."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q21: Abstraction (ILoyaltyProgram)
    {
        q: "Defining an `ILoyaltyProgram` interface (implemented by `BronzeTier` and `GoldTier`) allows the `PricingService` to apply discounts uniformly, regardless of the tier's specific rules. This is an example of:",
        options: ["Tight coupling.", "Polymorphism and Abstraction.", "SRP violation.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q22: Chain of Responsibility Use Case
    {
        q: "The reservation validation pipeline (Check Availability -> Check Credit Card -> Check Guest Status) can be modeled as a sequence of handlers using the:",
        options: ["Factory Pattern", "Chain of Responsibility Pattern", "Observer Pattern", "State Pattern"],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Medium"
    },

    // Q23: Encapsulation (Guest Data)
    {
        q: "Sensitive `Guest` data, like payment token references, must be stored as private fields, accessible only through controlled, secure methods. This principle is:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "LSP Violation"],
        answerIndex: 2,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q24: Data Structure for Room Access
    {
        q: "The most straightforward data structure for the `InventoryManager` to store and access `Room` objects by their unique `roomNumber` (e.g., '101') is a:",
        options: ["Singly Linked List.", "Hash Map (Dictionary).", "Stack.", "Max Heap."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    },

    // Q25: Modeling the Hotel Structure (Composition)
    {
        q: "The `Hotel` class should manage a collection of `Floor` objects, and each `Floor` object should manage a collection of `Room` objects. This hierarchy is an application of:",
        options: ["Inheritance.", "Composition/Aggregation.", "AOP (Aspect-Oriented Programming).", "Dependency Inversion Principle."],
        answerIndex: 1,
        chapter: "16: Design Hotel Management System",
        difficulty: "Easy"
    }
];

export { chapter_16_quiz_data };