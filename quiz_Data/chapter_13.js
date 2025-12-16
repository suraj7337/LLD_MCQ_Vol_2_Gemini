// Data structure for the quiz: 25 questions focused on Chapter 13: Design an Elevator System
const chapter_13_quiz_data = [
    // --- CHAPTER 13: DESIGN AN ELEVATOR SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern for Behavior
    {
        q: "Which design pattern is most appropriate for modeling the behavioral cycle of an elevator car (e.g., Idle, Moving, DoorOpen, EmergencyStop)?",
        options: ["Factory Pattern", "Strategy Pattern", "State Pattern", "Observer Pattern"],
        answerIndex: 2,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q2: Data Structure for Requests (Scheduling)
    {
        q: "In the `RequestProcessor` component, what data structure is best used to store and prioritize pending floor requests (both inside the car and from floors)?",
        options: ["FIFO Queue (Simple)", "Priority Queue or Min/Max Heap based on direction and floor.", "Hash Map for O(1) lookups.", "A simple Stack."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q3: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the primary responsibility of the `ElevatorController` class should be:",
        options: ["Handling motor control and safety checks.", "Calculating the shortest path and scheduling requests.", "Displaying the current floor number.", "Processing payment for riders."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q4: Separation of Concerns (Actuator vs. Logic)
    {
        q: "The actual physical mechanism that controls the motor speed and door movement should be encapsulated in a separate, concrete class (e.g., `MotorActuator`) and accessed via an interface. This is an example of:",
        options: ["Law of Demeter", "High Coupling", "Abstraction and Dependency Inversion Principle (DIP)", "Liskov Substitution Principle (LSP) violation"],
        answerIndex: 2,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q5: Design Pattern for Status Updates
    {
        q: "When an elevator changes its state (e.g., arrives at a floor), all interested parties (floor displays, internal panels) must be notified immediately. This one-to-many communication is managed by the:",
        options: ["Builder Pattern", "Command Pattern", "Observer Pattern", "Facade Pattern"],
        answerIndex: 2,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q6: Modeling Requests (Immutability)
    {
        q: "The `FloorRequest` object (containing the destination floor and direction) should ideally be immutable after creation because:",
        options: ["It simplifies debugging.", "A request, once made, should not change to maintain scheduling integrity and auditability.", "It increases memory usage.", "It prevents the elevator from moving."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q7: Singleton Justification
    {
        q: "In a multi-car system, the `CentralScheduler` component, responsible for assigning new requests to the optimal elevator car, should typically be implemented as a Singleton because:",
        options: ["It ensures only one decision-maker controls resource allocation across the entire system.", "It prevents the cars from moving too fast.", "It makes the class inheritable.", "It simplifies database connectivity."],
        answerIndex: 0,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q8: Open-Closed Principle (OCP - Scheduling)
    {
        q: "If the system needs to support different elevator scheduling algorithms (e.g., 'SCAN' vs. 'LOOK' vs. 'FIFO') without altering the core `ElevatorController` class, the scheduling logic should be implemented using the:",
        options: ["Memento Pattern", "Strategy Pattern", "Iterator Pattern", "Adapter Pattern"],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q9: Modeling the Car and Door (Composition)
    {
        q: "The `ElevatorCar` class contains an instance of the `Door` class. This relationship, where the car manages the door's lifecycle and state, is an example of:",
        options: ["Inheritance", "Dependency Injection", "Composition/Aggregation", "Realization"],
        answerIndex: 2,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q10: Concurrency (Handling Calls)
    {
        q: "When a passenger presses a floor button inside the car, the request must be added to the queue, and the button's light must turn on atomically. In a concurrent system, this requires:",
        options: ["Optimistic locking on the button light.", "A lock or mutex around the request queue and button state update.", "Polling the button status every millisecond.", "A global timeout."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Hard"
    },

    // Q11: Interface Segregation Principle (ISP)
    {
        q: "If the `IElevator` interface has methods like `moveUp()` and `openDoor()`, but also `calibrateSensors()` (only used by technicians), ISP suggests splitting it into:",
        options: ["`IElevator` and `IFloor`.", "`ICarControls` and `ITechnicianControls`.", "`IScheduler` and `IRequest`.", "`IState` and `ICommand`."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q12: Data Structure for Request Deduping
    {
        q: "To ensure a request (e.g., going to floor 5) is only entered into the priority queue once, even if the button is pressed multiple times, the system should use a separate:",
        options: ["Hash Set/Map to track active requests.", "Doubly Linked List.", "Stack.", "Global counter."],
        answerIndex: 0,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q13: Error Handling (Overload)
    {
        q: "If the elevator's internal `LoadSensor` detects an overload condition, the `ElevatorState` should transition to `OverloadedState`. This state should be responsible for:",
        options: ["Ignoring all new requests.", "Immediately moving the car to the ground floor.", "Preventing movement and triggering an alarm/display message.", "Opening the doors indefinitely."],
        answerIndex: 2,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q14: Modeling the Floor
    {
        q: "The `Floor` class should primarily be responsible for managing:",
        options: ["The elevator's current speed.", "The up/down call buttons and potentially a floor display.", "The internal state of the elevator motor.", "The scheduling algorithm."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q15: Abstraction (IRequest)
    {
        q: "By defining a common `IRequest` interface (implemented by `InternalRequest` and `ExternalRequest`), the `ElevatorController` can process all movement requests uniformly. This is an application of:",
        options: ["Inheritance.", "Polymorphism.", "Encapsulation.", "LSP violation."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q16: Decoupling Motor and Controller
    {
        q: "The `ElevatorController` sends instructions (e.g., `startMotor(Direction)`) without knowing the low-level electrical details. The relationship between the controller and the motor interface should be based on:",
        options: ["The Law of Demeter.", "The Adapter Pattern or Bridge Pattern.", "The Memento Pattern.", "The Builder Pattern."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q17: Liskov Substitution Principle (LSP)
    {
        q: "If a `HighSpeedElevator` class is a subclass of `ElevatorCar`, LSP dictates that any function designed to accept an `ElevatorCar` should work correctly with a `HighSpeedElevator`, provided:",
        options: ["The high-speed car is physically smaller.", "The derived car does not introduce any unexpected movement or safety behaviors.", "The system only has one elevator.", "It uses a different scheduling algorithm."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q18: Modeling Door State
    {
        q: "The `Door` class itself should have its own State machine (e.g., `DoorClosed`, `DoorOpening`, `DoorOpen`, `DoorClosing`). The `ElevatorController` only triggers transitions (e.g., `door.requestOpen()`). This is an example of:",
        options: ["High Cohesion.", "SRP violation.", "Tight Coupling.", "Facade Pattern."],
        answerIndex: 0,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q19: Command Pattern for Safety
    {
        q: "To centralize and log every action performed by the elevator (e.g., `MoveUpCommand`, `OpenDoorCommand`), which pattern should wrap these operations?",
        options: ["Factory Method Pattern", "Command Pattern", "Template Method Pattern", "Flyweight Pattern"],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q20: Façade Pattern for External Interface
    {
        q: "To provide building management with a simplified, single entry point for complex operations like `initializeSystem()` or `takeSystemOffline()`, the LLD should use the:",
        options: ["Decorator Pattern", "Chain of Responsibility Pattern", "Facade Pattern", "Interpreter Pattern"],
        answerIndex: 2,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q21: Extensibility (OCP - Sensors)
    {
        q: "If new types of sensors (e.g., a voice control sensor) need to be integrated into the car without altering the core `ElevatorCar` logic, the sensor integration should follow:",
        options: ["The Dependency Inversion Principle and OCP.", "The Builder Pattern.", "The Singleton Pattern.", "Hardcoding the new sensor logic."],
        answerIndex: 0,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q22: Data Modeling Floor Coordinates
    {
        q: "When modeling the building structure, the `Floor` objects should be stored in a collection that allows for quick access by floor number, most appropriately a:",
        options: ["A sorted Array/List indexed by floor number.", "A set of unique floor names.", "A key-value store mapping UUID to floor objects.", "A linked list."],
        answerIndex: 0,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q23: Handling Direction Change
    {
        q: "When an elevator completes its requests in one direction and needs to change direction, the logic for determining the new direction and next request should reside within the:",
        options: ["`Door` state.", "`ElevatorController` or its associated `SchedulerStrategy`.", "`Floor` class.", "`Button` class."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Medium"
    },

    // Q24: Data Structure for Door Obstruction
    {
        q: "The `Door` class should use the `Observer Pattern` to notify the `ElevatorController` if the `ObstructionSensor` detects a blockage. The data structure holding the observers in the `Door` class would be a:",
        options: ["List/Set of `IDoorObserver` references.", "A single boolean flag.", "A dedicated thread pool.", "A database table."],
        answerIndex: 0,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    },

    // Q25: Encapsulation (Internal State)
    {
        q: "The current direction, speed, and location of the elevator car should be private fields within the `ElevatorCar` class, accessible only via public getters (and controlled setters). This enforces:",
        options: ["Inheritance.", "Encapsulation.", "Polymorphism.", "Loose coupling."],
        answerIndex: 1,
        chapter: "13: Design an Elevator System",
        difficulty: "Easy"
    }
];

export { chapter_13_quiz_data };