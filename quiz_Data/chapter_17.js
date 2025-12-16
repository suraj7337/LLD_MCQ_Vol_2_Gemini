// Data structure for the quiz: 25 questions focused on Chapter 17: Design Airline Management System
const chapter_17_quiz_data = [
    // --- CHAPTER 17: DESIGN AIRLINE MANAGEMENT SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern for Flight Status
    {
        q: "The various states of a `Flight` (e.g., SCHEDULED, DELAYED, DEPARTED, LANDED, CANCELLED) are best modeled using which design pattern to manage complex transitions?",
        options: ["Decorator Pattern", "State Pattern", "Bridge Pattern", "Flyweight Pattern"],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q2: Concurrency Control (Seat Booking)
    {
        q: "To ensure that two concurrent customers cannot reserve the same seat on a flight simultaneously, the `BookingService` must use:",
        options: ["A simple array iteration.", "A Lock, Mutex, or database transaction around the seat status update.", "Asynchronous messaging.", "A global timeout."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q3: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the primary responsibility of the `SeatingManager` class should be:",
        options: ["Processing customer payments.", "Assigning seats, tracking seat availability, and managing the seat map of an aircraft.", "Managing pilot duty hours.", "Generating flight plans."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q4: Design Pattern for Fare Calculation
    {
        q: "If the final ticket price is determined by the combination of rules (e.g., base fare + flexible ticket surcharge + checked baggage fee), the pricing logic is best implemented using the:",
        options: ["Chain of Responsibility Pattern", "Strategy Pattern", "Template Method Pattern", "Decorator Pattern"],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q5: Data Structure for Seat Availability
    {
        q: "Which data structure is most appropriate for the `Aircraft` entity to quickly check and update the status of an individual seat (e.g., '3A')?",
        options: ["A simple Stack.", "A Hash Map (Dictionary) mapping seat ID to Status object.", "A doubly linked list.", "A Max Heap."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q6: Dependency Inversion Principle (DIP)
    {
        q: "The `FlightControl` component should depend on an `IAirTrafficControl` interface rather than a concrete `FAAControlSystem` class. This adheres to:",
        options: ["Law of Demeter", "Dependency Inversion Principle (DIP)", "High Coupling", "Liskov Substitution Principle (LSP) violation"],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q7: Open-Closed Principle (OCP - Check-in)
    {
        q: "To introduce a new check-in method (e.g., Kiosk, Mobile App, Web) without modifying the core `CheckInService`, the check-in process flow should be modeled using the:",
        options: ["Strategy Pattern and OCP.", "Singleton Pattern.", "Memento Pattern.", "Facade Pattern."],
        answerIndex: 0,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q8: Design Pattern for Status Dissemination
    {
        q: "When a flight status changes (e.g., delayed), all interested systems (Gate Display, Mobile App, Booking Agents) must be notified instantly. This decoupling is achieved using the:",
        options: ["Adapter Pattern", "Observer Pattern (or Pub/Sub)", "Command Pattern", "Builder Pattern"],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q9: Command Pattern Use Case
    {
        q: "The action of checking a passenger into a flight, which involves multiple steps (seat assignment, manifest update, boarding pass generation), should be encapsulated as `ICommand` objects primarily to support:",
        options: ["The Decorator Pattern.", "Centralized logging, transactional handling, and potential audit trails.", "Immediate deletion of the flight.", "Simple UI rendering."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q10: Liskov Substitution Principle (LSP)
    {
        q: "If a `CargoFlight` is a subclass of `Flight`, LSP ensures that any function designed to operate on a base `Flight` object (e.g., `calculateFuelNeeds(Flight)`) will work correctly with a `CargoFlight` instance, provided:",
        options: ["The cargo flight is faster.", "The subclass adheres to the base class's contract for inputs and outputs.", "The system is a distributed environment.", "It uses a different airport."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q11: Facade Pattern
    {
        q: "The `PassengerService` can provide a single, simplified method like `processBoarding(ticketId)` that internally coordinates `ManifestService`, `GateControl`, and `SecurityCheck`. This organizational pattern is the:",
        options: ["Factory Pattern", "Facade Pattern", "Proxy Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q12: Singleton Justification
    {
        q: "The `SystemClock` or `TimeManager` component, used to coordinate all time-sensitive operations like flight scheduling and departure triggers, should typically be implemented as a Singleton because:",
        options: ["It makes the class inheritable.", "It ensures only one global, consistent source for time-related events across the system.", "It guarantees high availability.", "It prevents the flight from being delayed."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q13: Data Modeling (Booking Entity)
    {
        q: "The `Booking` entity, representing a confirmed reservation, must minimally include references (IDs) to:",
        options: ["The pilot's training record.", "The `Flight`, `Passenger`, assigned `Seat`, and fare class.", "The source code of the application.", "The competitor's flight routes."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q14: Interface Segregation Principle (ISP)
    {
        q: "If the `IFlightOperations` interface includes `updateGateStatus()` (for ground staff) and `calculateFlightPath()` (only for flight planners), ISP suggests separating it into interfaces such as:",
        options: ["`IGroundOperations` and `IFlightPlanning`.", "`IPassenger` and `ITicket`.", "`IBooking` and `IFlight`.", "`IConfiguration` and `IReport`."],
        answerIndex: 0,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q15: Builder Pattern Use Case
    {
        q: "The creation of a complex, highly specified object like `FlightSchedule` (involving departure time, arrival time, aircraft type, route, and multiple layovers) is best managed using the:",
        options: ["Prototype Pattern", "Builder Pattern", "Interpreter Pattern", "Strategy Pattern"],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q16: Data Modeling (Passenger Manifest)
    {
        q: "The `FlightManifest` entity should primarily be responsible for tracking:",
        options: ["The airline's financial metrics.", "The list of checked-in passengers, their seat assignments, and boarding status for a specific flight.", "The weather forecast for the route.", "The cost of the airplane fuel."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q17: Concurrency (Manifest Update)
    {
        q: "Why is it crucial that the operation to add a passenger to the `FlightManifest` is atomic?",
        options: ["To avoid network latency.", "To ensure the passenger count and seat status are updated synchronously and accurately, preventing overbooking or seating conflicts.", "To simplify the UI.", "To increase the system's overall speed."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q18: Decorator Pattern for Ticket Features
    {
        q: "To dynamically add benefits to a base ticket (e.g., adding `LoungeAccess` and `ExtraBaggageAllowance` features) without altering the core `Ticket` class, which pattern provides the most flexible LLD approach?",
        options: ["Chain of Responsibility Pattern", "Decorator Pattern", "State Pattern", "Singleton Pattern"],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Hard"
    },

    // Q19: Factory Method Use Case
    {
        q: "An `AircraftFactory` is used by the `FleetManager` to create the appropriate `Aircraft` object type (e.g., `Boeing737`, `AirbusA320`) based on flight requirements. This adheres to:",
        options: ["The Memento Pattern.", "The Open-Closed Principle (OCP).", "The Adapter Pattern.", "The Observer Pattern."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q20: Error Handling (Overcapacity)
    {
        q: "If the `BookingService` determines that a requested seat class is fully booked, it should:",
        options: ["Automatically upgrade the passenger to the next class.", "Throw a specific `CapacityExceededException` or return a corresponding error code.", "Ignore the request silently.", "Cancel all other bookings."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q21: Abstraction (ILoyaltyStatus)
    {
        q: "Defining an `ILoyaltyStatus` interface (implemented by `SilverMember` and `PlatinumMember`) allows the `CheckInService` to apply priority boarding uniformly, regardless of the tier's specific rules. This is an example of:",
        options: ["Tight coupling.", "Polymorphism and Abstraction.", "SRP violation.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q22: Chain of Responsibility Use Case
    {
        q: "The passenger boarding process (Validate Ticket -> Check Security Clearance -> Verify Gate Assignment) can be modeled as a sequence of handlers using the:",
        options: ["Factory Pattern", "Chain of Responsibility Pattern", "Observer Pattern", "State Pattern"],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Medium"
    },

    // Q23: Encapsulation (Sensitive Data)
    {
        q: "Sensitive `Passenger` data, such as passport details, must be stored as private fields, accessible only through controlled, secure methods. This principle is:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "LSP Violation"],
        answerIndex: 2,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q24: Data Structure for Route Access
    {
        q: "To store and efficiently access detailed information about a flight route based on the origin-destination pair (e.g., 'JFK-LAX'), the best structure is typically a:",
        options: ["Singly Linked List.", "Hash Map (Dictionary) using the O-D pair as the key.", "Stack.", "Max Heap."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    },

    // Q25: Modeling Aircraft Structure (Composition)
    {
        q: "The `Aircraft` class should manage a collection of `Seat` objects, and the `Seat` objects should manage references to `Passenger` objects. This relationship hierarchy is an application of:",
        options: ["Inheritance.", "Composition/Aggregation.", "AOP (Aspect-Oriented Programming).", "Dependency Inversion Principle."],
        answerIndex: 1,
        chapter: "17: Design Airline Management System",
        difficulty: "Easy"
    }
];

export { chapter_17_quiz_data };