// Data structure for the quiz: 25 questions focused on Chapter 21: Design a Concert Ticket Booking System
const chapter_21_quiz_data = [
    // --- CHAPTER 21: DESIGN A CONCERT TICKET BOOKING SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Concurrency Control (Seat Reservation)
    {
        q: "In a high-traffic ticket system, to prevent simultaneous booking of the same seat, the `SeatReservationService` must implement a time-bound, pessimistic locking mechanism known as:",
        options: ["A simple `setTimeout`.", "Distributed Transaction or two-phase commit.", "A 'Hold' state protected by an exclusive lock or database transaction.", "Asynchronous file writing."],
        answerIndex: 2,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q2: Core Design Pattern for Ticket Status
    {
        q: "The various statuses of a `Ticket` (e.g., AVAILABLE, HOLD, SOLD, SCANNED, VOID) are best modeled using which design pattern to handle complex, state-dependent operations?",
        options: ["Decorator Pattern", "State Pattern", "Bridge Pattern", "Flyweight Pattern"],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q3: Data Structure for Venue Seating
    {
        q: "To efficiently check seat availability and find adjacent seats in a structured venue like a stadium or theater, the `VenueLayoutManager` should use a data structure optimized for spatial representation, such as a:",
        options: ["A simple Stack.", "A 2D Array or Grid/Matrix structure.", "A Hash Set.", "A FIFO Queue."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q4: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the primary responsibility of the `FeeCalculator` class should be:",
        options: ["Processing customer credit card payments.", "Calculating dynamic pricing, service fees, and taxes for the final transaction amount.", "Managing user account profiles and passwords.", "Generating venue seating charts."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q5: Design Pattern for Pricing Strategy
    {
        q: "If the final ticket price depends on dynamic rules (e.g., Early Bird, VIP Package, Last-Minute Discount, or Platinum Tier), the pricing logic should be modeled using the:",
        options: ["Template Method Pattern", "Strategy Pattern", "Observer Pattern", "Memento Pattern"],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q6: Dependency Inversion Principle (DIP)
    {
        q: "The `BookingEngine` should depend on an `ITicketInventory` interface rather than a concrete `SQLTicketDatabase` class. This allows easy swapping of the inventory source and adheres to:",
        options: ["Law of Demeter", "Dependency Inversion Principle (DIP)", "High Coupling", "Liskov Substitution Principle (LSP) violation"],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q7: Open-Closed Principle (OCP - Validation)
    {
        q: "To introduce a new validation rule (e.g., 'Limit 4 tickets per user' or 'Must be 18+') without modifying the core `BookingProcessor`, the validation flow should be modeled using the:",
        options: ["Chain of Responsibility Pattern and OCP.", "Singleton Pattern.", "Facade Pattern.", "Adapter Pattern."],
        answerIndex: 0,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q8: Design Pattern for Waitlist Notification
    {
        q: "When a reserved ticket hold expires, the ticket becomes available, and the next person on the waitlist must be notified. This event-driven approach uses the:",
        options: ["Builder Pattern", "Observer Pattern (or Pub/Sub)", "Command Pattern", "Proxy Pattern"],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q9: Command Pattern Use Case
    {
        q: "The action of 'processing a refund,' which involves multiple steps (releasing seat, updating order status, triggering payment reversal), should be encapsulated as an `ICommand` object primarily to support:",
        options: ["The Decorator Pattern.", "Auditability, transactional logging, and reliable execution.", "Immediate database deletion.", "Simple UI rendering."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q10: Liskov Substitution Principle (LSP)
    {
        q: "If `PremiumTicket` is a subclass of `BaseTicket`, LSP ensures that any module relying on `BaseTicket` (e.g., the `ValidationService`) can substitute `PremiumTicket` without errors, provided:",
        options: ["The premium ticket has a higher price.", "The subclass fulfills the contract (methods and behavior) defined by the base class.", "The system uses a microservice architecture.", "The concert is sold out."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q11: Facade Pattern
    {
        q: "The public-facing `TicketAPI` can provide a single, simplified method like `purchaseTicket(eventID, seatID)` that internally coordinates `ReservationService`, `PricingEngine`, and `PaymentGateway`. This organizational pattern is the:",
        options: ["Factory Pattern", "Facade Pattern", "Proxy Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q12: Singleton Justification
    {
        q: "The `SystemRateLimiter` component, which governs the maximum number of requests per second to protect the booking system during a ticket launch, should typically be implemented as a Singleton because:",
        options: ["It prevents the class from being inherited.", "It ensures one global, consistent point of control for throttling policy.", "It guarantees high availability.", "It makes the class non-inheritable."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q13: Data Modeling (Ticket Entity)
    {
        q: "The `Ticket` entity, representing a single purchased entry, must minimally include references (IDs) to:",
        options: ["The artist's tour bus route.", "The `Event`, the `User` (buyer), the specific `SeatID`, and its unique `AccessCode`.", "The entire seating chart for all venues.", "The competitor's website URL."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q14: Interface Segregation Principle (ISP)
    {
        q: "If the `ITicketManager` interface includes `releaseHold()` (for booking flow) and `generateSalesReports()` (only for accounting), ISP suggests separating it into interfaces such as:",
        options: ["`IReservationOperations` and `IReportingOperations`.", "`IUser` and `IEvent`.", "`IPayment` and `ITicket`.", "`IConfiguration` and `IValidator`."],
        answerIndex: 0,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q15: Builder Pattern Use Case
    {
        q: "The creation of a complex, multi-layered object like an `EventConfiguration` (involving date, venue, different ticket tiers, pre-sale codes, and on-sale dates) is best managed using the:",
        options: ["Prototype Pattern", "Builder Pattern", "Interpreter Pattern", "Strategy Pattern"],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q16: Data Structure for Waitlist
    {
        q: "To ensure that waitlisted users are granted access in the order they joined, the `WaitlistManager` must use a data structure that preserves the insertion order, such as a:",
        options: ["Singly Linked List.", "FIFO Queue.", "Stack.", "Hash Map."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q17: Concurrency (Payment Confirmation)
    {
        q: "The final step of marking a ticket status from 'HOLD' to 'SOLD' must only happen after receiving a successful response from the `PaymentGateway`. This requirement mandates:",
        options: ["A simple `if` condition.", "A compensating transaction or two-phase commit strategy to ensure consistency.", "A global timeout.", "Using a slower database."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q18: Decorator Pattern for Ticket Add-ons
    {
        q: "To dynamically add features to a base ticket (e.g., attaching `VIPLoungeAccess`, `MerchandiseVoucher`, or `Insurance` options) without changing the core `Ticket` class, which pattern is ideal?",
        options: ["Chain of Responsibility Pattern", "Decorator Pattern", "State Pattern", "Singleton Pattern"],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Hard"
    },

    // Q19: Factory Method Use Case
    {
        q: "A `TicketTypeFactory` is used by the `EventConfigurator` to create the appropriate `Ticket` object type (e.g., `GeneralAdmission`, `ReservedSeat`, `StandingRoom`) based on the seating arrangement. This adheres to:",
        options: ["The Memento Pattern.", "The Open-Closed Principle (OCP).", "The Adapter Pattern.", "The Observer Pattern."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q20: Error Handling (Hold Expiry)
    {
        q: "If a user fails to complete payment before the reservation time limit expires, the `ReservationService` should:",
        options: ["Automatically extend the hold time by 5 minutes.", "Trigger a process to revert the seat status from 'HOLD' back to 'AVAILABLE' and notify the next waitlist user.", "Ignore the transaction silently.", "Cancel the user's account."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q21: Abstraction (IExternalService)
    {
        q: "Defining an `IGeoLocationService` interface (implemented by `GoogleMapsAPI` and `BingMapsAPI`) allows the `VenueManager` to look up addresses uniformly. This is an example of:",
        options: ["Tight coupling.", "Polymorphism and Abstraction.", "SRP violation.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q22: Data Structure for Dynamic Availability
    {
        q: "For tracking the rapidly changing availability of seats, where seats are taken off-market (HOLD) and returned (AVAILABLE), the primary mechanism should be a combination of a persistent data store and a fast, concurrent mechanism like a:",
        options: ["Singly Linked List.", "Distributed Cache (e.g., Redis) or in-memory map for the 'live' inventory.", "Stack.", "Max Heap."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Medium"
    },

    // Q23: Encapsulation (Access Code)
    {
        q: "The unique `AccessCode` on a ticket, used for entry validation, must be stored as a private field within the `Ticket` object, accessible only through a controlled method like `getEncryptedAccessCode()`. This principle is:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "LSP Violation"],
        answerIndex: 2,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q24: Data Structure for Ticket Scanning
    {
        q: "To quickly verify the validity of a ticket `AccessCode` at the entry gate, the `ValidationService` must use a data structure optimized for O(1) average time lookup, such as a:",
        options: ["Linear Array.", "Hash Map (Dictionary) mapping Access Code to Ticket Status.", "Sorted List.", "Binary Search Tree."],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Easy"
    },

    // Q25: Modeling the Booking Flow (Template Method)
    {
        q: "If the overall booking flow (Validate User -> Reserve Seat -> Process Payment -> Confirm Ticket) is standard, but the 'Process Payment' step changes per region (e.g., Credit Card vs. Mobile Wallet), the standardizing pattern is the:",
        options: ["Chain of Responsibility Pattern", "Template Method Pattern", "State Pattern", "Composite Pattern"],
        answerIndex: 1,
        chapter: "21: Design a Concert Ticket Booking System",
        difficulty: "Hard"
    }
];

export { chapter_21_quiz_data };