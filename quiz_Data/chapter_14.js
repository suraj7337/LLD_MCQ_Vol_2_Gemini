// Data structure for the quiz: 25 questions focused on Chapter 14: Design Car Rental System
const chapter_14_quiz_data = [
    // --- CHAPTER 14: DESIGN CAR RENTAL SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Entity Modeling
    {
        q: "In the LLD, the primary attributes of the `Car` entity should include:",
        options: ["Manufacturer, license plate, color, and current status (e.g., AVAILABLE, BOOKED, MAINTENANCE).", "Only the price.", "The customer's email address.", "The list of all past renters."],
        answerIndex: 0,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q2: Modeling Booking Status (State Pattern)
    {
        q: "The lifecycle of a `Booking` (e.g., RESERVED, ACTIVE, CANCELLED, COMPLETED) is best managed using which design pattern?",
        options: ["Builder Pattern", "Strategy Pattern", "State Pattern", "Observer Pattern"],
        answerIndex: 2,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q3: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the primary responsibility of the `InventoryManager` class should be:",
        options: ["Handling user authentication and payment processing.", "Managing the collection of all vehicles and querying car availability.", "Generating invoices and sending emails.", "Calculating the total rental duration."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q4: Design Pattern for Pricing
    {
        q: "If the system needs to support multiple pricing schemes (e.g., standard daily rate, weekend special, loyalty discount), the calculation logic should be implemented using the:",
        options: ["Factory Pattern", "Strategy Pattern", "Template Method Pattern", "Decorator Pattern"],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q5: Dependency Inversion Principle (DIP)
    {
        q: "The `RentalService` should depend on an `IPaymentGateway` interface rather than a concrete `StripePaymentGateway` class. This follows:",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "Law of Demeter", "High Coupling"],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q6: Modeling User Roles (Inheritance/Polymorphism)
    {
        q: "If `Customer` and `Admin` classes inherit from a base `User` class, which OOP principle allows the system to treat both consistently when logging in?",
        options: ["Encapsulation", "Polymorphism", "Abstraction Violation", "Composition"],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q7: Data Structure for Availability Lookup
    {
        q: "To efficiently check if a car is available at a specific location for a specific date range, the `InventoryManager` should internally use a structure optimized for time-based lookups, such as:",
        options: ["A simple unsorted list.", "A complex indexing mechanism, often using a B-tree or range query optimized data store.", "A stack.", "A queue."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Hard"
    },

    // Q8: Open-Closed Principle (OCP - Notifications)
    {
        q: "To easily add new notification channels (e.g., SMS, WhatsApp) upon booking confirmation without modifying the core `BookingService`, the notification logic should be based on:",
        options: ["Strategy Pattern and OCP.", "Singleton Pattern.", "Facade Pattern.", "Hardcoding new channels."],
        answerIndex: 0,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q9: Factory Method Use Case
    {
        q: "A `VehicleFactory` is best used in the LLD to create and initialize different types of vehicles (e.g., `Sedan`, `SUV`, `Truck`) based on input parameters. This pattern adheres to:",
        options: ["The Memento Pattern.", "The Open-Closed Principle (OCP).", "The Decorator Pattern.", "The Observer Pattern."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q10: Transactional Integrity (Database)
    {
        q: "When creating a booking, two database updates are critical: changing the car status to BOOKED and creating the `Booking` record. These should be treated as:",
        options: ["Two independent, sequential operations.", "A single, atomic transaction to ensure data integrity.", "Asynchronous logging events.", "A simple array update."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q11: LLD for Auditing
    {
        q: "To ensure that every state change in a critical entity (like `Car` status or `Booking` status) is recorded for auditing and debugging, the LLD should integrate:",
        options: ["A centralized `AuditLogger` accessed by an Observer/Listener pattern.", "A simple console printout.", "A large global variable.", "Only storing the last status."],
        answerIndex: 0,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q12: Interface Segregation Principle (ISP)
    {
        q: "If the `IVehicle` interface includes `startEngine()` and `refuel()`, but also `performHeavyMaintenance()` (only for mechanics), ISP suggests creating separate interfaces like:",
        options: ["`IUser` and `IAdmin`.", "`IRentableVehicle` and `IMaintainableVehicle`.", "`IDriver` and `ICar`.", "`IBooking` and `IPayment`."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q13: Façade Pattern for Checkout
    {
        q: "The process of vehicle checkout (checking license, processing payment, updating status, printing contract) involves multiple services. A simplified, single entry point to coordinate these services should be implemented using the:",
        options: ["Chain of Responsibility Pattern", "Facade Pattern", "Adapter Pattern", "Mediator Pattern"],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q14: Command Pattern Use Case
    {
        q: "To enable decoupled execution of user actions and support potential undo functionality (e.g., reversing a cancellation), which pattern should be used to model actions like `ReserveCarAction`?",
        options: ["Builder Pattern", "Command Pattern", "Iterator Pattern", "Proxy Pattern"],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q15: Modeling Locations
    {
        q: "The `RentalLocation` entity (or Branch) should primarily manage:",
        options: ["The specific inventory of cars available at that branch and its operating hours.", "The global price list for all cars.", "The user's credit card details.", "The entire rental history of the company."],
        answerIndex: 0,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q16: Data Modeling for Booking Details
    {
        q: "The `Booking` entity should contain references to which other core entities via their unique IDs?",
        options: ["The car rented, the customer who rented it, and the pickup/return locations.", "The entire invoice history of the customer.", "The source code of the application.", "The marketing budget."],
        answerIndex: 0,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q17: Error Handling (Overlapping Booking)
    {
        q: "If a new reservation request attempts to book a car that is already reserved for part of the requested time range, the `BookingService` must:",
        options: ["Ignore the overlap and proceed.", "Throw a specific exception or return an error message to the client.", "Automatically find another car.", "Cancel the existing reservation."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q18: Modeling Car Features (Decorator Pattern)
    {
        q: "If the base rental price needs to be augmented by optional extras (e.g., GPS, child seat, insurance), which pattern provides a flexible LLD approach to dynamically wrapping the base price calculation?",
        options: ["Singleton Pattern", "Decorator Pattern", "Chain of Responsibility Pattern", "State Pattern"],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Hard"
    },

    // Q19: OOPS Principle for Inventory Access
    {
        q: "The actual list/map of all cars should be a private member of the `InventoryManager` class, with public methods controlling access. This enforces:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "LSP violation"],
        answerIndex: 2,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q20: Singleton Justification
    {
        q: "Which of the following components in a single-instance application deployment might logically be implemented as a Singleton to ensure global consistency?",
        options: ["Individual `Car` instance.", "`SystemConfiguration` or `AuthTokenManager`.", "Every `Booking` object.", "Every `Customer` object."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q21: Liskov Substitution Principle (LSP)
    {
        q: "If a function is designed to take an `IVehicle` and call its `calculateRentalPrice()` method, LSP ensures that it works correctly if a specialized `LuxuryVehicle` is passed, provided the `LuxuryVehicle`:",
        options: ["Has a larger engine.", "Still adheres to the contract of `IVehicle`, even if its price calculation is more complex.", "Is cheaper than the standard vehicle.", "Requires an Admin login."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q22: Data Structure for Location Lookup
    {
        q: "To quickly find the closest rental branch to a customer's current GPS coordinate, the locations might be indexed using a specialized data structure like a:",
        options: ["Trie.", "Quadtree or K-D Tree.", "Stack.", "Linked List."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Hard"
    },

    // Q23: Abstraction (IInvoiceGenerator)
    {
        q: "Defining an `IInvoiceGenerator` interface (implemented by `PDFInvoiceGenerator` and `EmailInvoiceGenerator`) allows the `RentalService` to be unaware of the final output format. This is an example of:",
        options: ["Tight coupling.", "Polymorphism and Abstraction.", "SRP violation.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    },

    // Q24: Chain of Responsibility Use Case
    {
        q: "The request validation process (e.g., Is the car available? Is the user verified? Is the payment valid?) can be modeled sequentially using the:",
        options: ["Factory Pattern", "Chain of Responsibility Pattern", "Observer Pattern", "State Pattern"],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Medium"
    },

    // Q25: Modeling the `Maintenance` Entity
    {
        q: "The `Maintenance` entity should primarily track:",
        options: ["The entire system's uptime.", "The car ID, maintenance type, start/end dates, and a reference to the servicing mechanic.", "The customer's preferred car model.", "The company's stock market price."],
        answerIndex: 1,
        chapter: "14: Design Car Rental System",
        difficulty: "Easy"
    }
];

export { chapter_14_quiz_data };