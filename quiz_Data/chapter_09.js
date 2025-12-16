// Data structure for the quiz: 25 questions focused on Chapter 9: Design LinkedIn
const chapter_09_quiz_data = [
    // --- CHAPTER 9: DESIGN LINKEDIN (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern (Feed Generation)
    {
        q: "To allow for interchangeable algorithms for generating a user's personalized news feed (e.g., chronological, algorithmic, sponsored-heavy), which design pattern should define the ranking logic?",
        options: ["Observer Pattern", "Strategy Pattern", "Template Method Pattern", "Factory Method Pattern"],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q2: Class Responsibility (SRP - Profile)
    {
        q: "To adhere to SRP, which class should be solely responsible for aggregating and formatting all profile data (Education, Experience, Skills) for display, without handling persistence or authorization?",
        options: ["ProfileService", "ExperienceDAO", "ProfileFormatter", "AuthorizationService"],
        answerIndex: 2,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q3: Data Modeling (Connections)
    {
        q: "In an LLD, how should the relationship between a `User` and their `Connections` be modeled to allow efficient lookup of direct (1st degree) and indirect (2nd degree) links?",
        options: ["A simple array of User IDs.", "A Hash Set for fast lookups.", "An Adjacency List or Map representing a Graph data structure.", "A static global variable."],
        answerIndex: 2,
        chapter: "9: Design LinkedIn",
        difficulty: "Easy"
    },

    // Q4: Extensibility (OCP - Posts)
    {
        q: "If the system needs to introduce new types of posts (e.g., Video Post, Poll Post) without changing the core `PostRenderer` component, which principle should be followed?",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "Single Responsibility Principle (SRP)", "Law of Demeter"],
        answerIndex: 0,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q5: Design Pattern for Notifications
    {
        q: "When a user posts a new job, all relevant followers (subscribers) should receive an alert. This many-to-many communication is best managed using the:",
        options: ["Command Pattern", "Observer Pattern", "Builder Pattern", "Adapter Pattern"],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Easy"
    },

    // Q6: Concurrency (Likes/Reactions)
    {
        q: "When many users react to the same post simultaneously, the LLD must implement a mechanism (like locking or atomic updates) to prevent what common concurrency issue with the 'like count' field?",
        options: ["Deadlock.", "Race Condition.", "Memory Leak.", "Stack Overflow."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Hard"
    },

    // Q7: Decoupling Search
    {
        q: "To enable quick searching of users and companies, the application logic interacts with the search index via an abstract `ISearchService` interface. This decision is mandated by:",
        options: ["The Law of Demeter.", "The Dependency Inversion Principle (DIP).", "The Memento Pattern.", "The Factory Method Pattern."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q8: Authorization Flow
    {
        q: "When a user tries to view another profile, the system must check a sequence of access rules (e.g., 'Is the viewer connected to the target?', 'Is the target profile private?'). This sequence is best structured using the:",
        options: ["State Pattern", "Chain of Responsibility Pattern", "Iterator Pattern", "Facade Pattern"],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q9: Data Modeling (Profile Details)
    {
        q: "The `UserProfile` class contains a collection of objects like `Experience`, `Education`, and `Skill`. This relationship is best modeled using:",
        options: ["Inheritance.", "Dependency Injection.", "Composition or Aggregation.", "Realization."],
        answerIndex: 2,
        chapter: "9: Design LinkedIn",
        difficulty: "Easy"
    },

    // Q10: Decoupling Messaging
    {
        q: "In the LLD for the messaging subsystem, if `UserA` sends a message to `UserB`, the component responsible for decoupling them and managing the conversation flow without direct knowledge of each other is the:",
        options: ["Adapter Pattern.", "Mediator Pattern.", "Command Pattern.", "Proxy Pattern."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Hard"
    },

    // Q11: Interface Segregation Principle (ISP)
    {
        q: "If a monolithic `IUser` interface has methods like `postJobListing()` (only for recruiters) and `sendConnectionRequest()` (for all users), ISP suggests splitting it into separate role-specific interfaces, like:",
        options: ["`IUser` and `IRecruiter` interfaces.", "`IRecruiter` and `IJobSeeker` interfaces.", "`IRole` and `IAction` interfaces.", "`IProfile` and `ISettings` interfaces."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Hard"
    },

    // Q12: Transaction Atomicity
    {
        q: "When a user accepts a connection request, the LLD must ensure that: 1. The `ConnectionRequest` is deleted, AND 2. A two-way link is created in the connections database. This is enforced by:",
        options: ["Eventual consistency.", "A single, atomic database transaction with commit/rollback.", "An asynchronous queue.", "A manual review process."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q13: Design Pattern for External Services
    {
        q: "To integrate job listings from external job boards with differing API formats, which structural pattern should be used to translate external objects into the internal `JobListing` object format?",
        options: ["Adapter Pattern", "Bridge Pattern", "Flyweight Pattern", "Decorator Pattern"],
        answerIndex: 0,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q14: State Modeling
    {
        q: "The `ConnectionRequest` object should model its flow (e.g., Pending, Accepted, Rejected) using the:",
        options: ["Strategy Pattern.", "State Pattern.", "Singleton Pattern.", "Builder Pattern."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Easy"
    },

    // Q15: Error Handling (Connection Limit)
    {
        q: "If a user attempts to send a connection request but has already reached the maximum allowed limit of pending requests, the `ConnectionService` should:",
        options: ["Silently fail the request.", "Throw a specific `ConnectionLimitExceededException` to be handled by the UI.", "Delete a random existing pending request.", "Automatically upgrade the user's account."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Easy"
    },

    // Q16: Singleton Justification
    {
        q: "The `RateLimitingService` (which manages how often a user can post or send messages) should typically be a Singleton because:",
        options: ["It simplifies testing.", "It ensures global, consistent control and tracking of limits across the entire application instance.", "It allows for easy inheritance.", "It makes the service immutable."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q17: Data Structure for Timeline
    {
        q: "To efficiently retrieve a user's chronological activity history (posts, likes, comments, connections) for their activity timeline, the data should be stored as a:",
        options: ["Set of unique activity types.", "List of immutable `ActivityLogEntry` objects, indexed and ordered by timestamp.", "Stack of actions.", "A single JSON blob."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q18: Service Layer Justification
    {
        q: "The primary reason for separating core logic into a `UserService` and a `UserRepository` is to enforce which principle, ensuring the `UserService` focuses on business rules?",
        options: ["Law of Demeter.", "Single Responsibility Principle (SRP).", "Memento Pattern.", "Facade Pattern."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Easy"
    },

    // Q19: Modeling User Roles
    {
        q: "To define the specific behavior and capabilities associated with different user roles (e.g., a 'Recruiter' having access to candidate search filters), the LLD can apply the:",
        options: ["Builder Pattern (for complex object creation).", "Strategy Pattern (for role-specific capability execution).", "Proxy Pattern (for access control).", "Iterator Pattern (for collection traversal)."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Hard"
    },

    // Q20: Factory Method Use Case
    {
        q: "A `ContentFactory` is useful in the LLD to ensure that newly created content (Posts, Comments) is correctly:",
        options: ["Stored immediately in cache.", "Initialized with required default metadata (timestamp, ID, initial status) and validated.", "Sent to the CEO via email.", "Hardcoded with placeholder text."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Easy"
    },

    // Q21: Design Pattern for Security/Access
    {
        q: "To prevent direct access to the sensitive `IProfileService` object and add a layer for logging and permission checking before execution, you could wrap it in a:",
        options: ["Command Pattern", "Proxy Pattern", "Bridge Pattern", "Mediator Pattern"],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Hard"
    },

    // Q22: Profile Updates (Optimistic Locking)
    {
        q: "If two recruiters try to update the same job listing simultaneously, what LLD technique is used to check for conflicts before saving, typically via a version number?",
        options: ["Pessimistic Locking.", "Optimistic Locking.", "A global mutex.", "A simple timestamp comparison."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q23: Immutable Data
    {
        q: "Which piece of data, once generated, should typically be immutable within the system to ensure integrity and auditability?",
        options: ["User's Headline.", "Job Posting Salary Range.", "Content Creation Timestamp.", "Post Description."],
        answerIndex: 2,
        chapter: "9: Design LinkedIn",
        difficulty: "Easy"
    },

    // Q24: Pattern for System Initialization
    {
        q: "To simplify the user onboarding process (which involves creating a profile, assigning a default role, and generating initial feed data) into a single, clean method call, the LLD should employ the:",
        options: ["Template Method Pattern", "Interpreter Pattern", "Facade Pattern", "Flyweight Pattern"],
        answerIndex: 2,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    },

    // Q25: LSP and Content
    {
        q: "If `Post` is a subclass of `FeedItem`, LSP dictates that any component designed to operate on a `FeedItem` (e.g., a `FeedRenderer`) should be able to operate on a `Post` object without breaking its functionality, provided:",
        options: ["The `Post` object is exactly identical to the `FeedItem` object.", "The methods inherited or implemented by `Post` adhere to the contract defined by `FeedItem`.", "The `Post` object is made immutable.", "The `FeedRenderer` uses the Singleton pattern."],
        answerIndex: 1,
        chapter: "9: Design LinkedIn",
        difficulty: "Medium"
    }
];

export { chapter_09_quiz_data };