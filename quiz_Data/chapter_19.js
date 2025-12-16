// Data structure for the quiz: 25 questions focused on Chapter 19: Design a Social Network like Facebook
const chapter_19_quiz_data = [
    // --- CHAPTER 19: DESIGN A SOCIAL NETWORK (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Data Structure for User Relationships
    {
        q: "The relationships between users (Friend, Follower, Blocked) are fundamentally modeled using which primary data structure in the `RelationshipManager` component?",
        options: ["A simple Stack.", "A Hash Set.", "A Graph structure (Adjacency List/Matrix).", "A FIFO Queue."],
        answerIndex: 2,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q2: Fanout Mechanism (Feed Generation)
    {
        q: "When a user publishes a new post, the mechanism responsible for delivering this content to the feed of all followers is best modeled by which LLD pattern?",
        options: ["Builder Pattern", "Decorator Pattern", "Observer Pattern (or Pub/Sub)", "Facade Pattern"],
        answerIndex: 2,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q3: Concurrency Control (Liking/Reactions)
    {
        q: "To prevent race conditions when two users 'like' the same post simultaneously, the update to the post's `likeCount` must be protected by:",
        options: ["A Read-Only Database replica.", "A Lock, Mutex, or Atomic/Transactional Counter.", "A simple `setTimeout` function.", "Asynchronous file writing."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q4: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the primary responsibility of the `PrivacyPolicyEngine` class should be:",
        options: ["Generating the user's news feed.", "Enforcing viewing permissions (e.g., Friend-only, Public) before content delivery.", "Storing all user media files.", "Managing user authentication tokens."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q5: Design Pattern for Post Types
    {
        q: "If the system supports different types of posts (e.g., TextPost, PhotoPost, VideoPost), handling their creation uniformly while allowing type-specific processing is best achieved using the:",
        options: ["Bridge Pattern", "Factory Method or Abstract Factory Pattern", "Chain of Responsibility Pattern", "Memento Pattern"],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q6: Open-Closed Principle (OCP - Media)
    {
        q: "If a new type of media attachment (e.g., 3D Model) is introduced, the `PostRenderingService` should be extended to handle it without modifying existing logic. This is achieved using:",
        options: ["The Proxy Pattern.", "Polymorphism and OCP, allowing new media types to implement a common `IMedia` interface.", "The Interpreter Pattern.", "Tight coupling."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q7: Decorator Pattern Use Case
    {
        q: "To dynamically apply extra processing or features to a base `Post` (e.g., adding `LocationTagging`, `LinkPreview`, or `SponsoredAd` status), the LLD should employ the:",
        options: ["State Pattern", "Decorator Pattern", "Singleton Pattern", "Command Pattern"],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Hard"
    },

    // Q8: Modeling Permissions (Strategy)
    {
        q: "To allow a user to choose different sharing policies for a post (Public, Friends, Custom List), the `PermissionManager` should utilize the:",
        options: ["Adapter Pattern", "Strategy Pattern", "Observer Pattern", "Template Method Pattern"],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q9: Command Pattern Use Case
    {
        q: "The action of 'sending a friend request,' which involves modifying two user relationship statuses and creating a notification, should be encapsulated as an `ICommand` to support:",
        options: ["Simple UI rendering.", "Serialization, persistence, and possible compensation (undo) logic.", "The Flyweight Pattern.", "Immediate system shutdown."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q10: Data Modeling (Post vs. Comment)
    {
        q: "A `Comment` entity should maintain a one-to-many relationship with a `Post` entity. This link is primarily established using:",
        options: ["The Comment's creation timestamp.", "The Post's unique ID stored as a foreign key in the Comment entity.", "The user's profile picture.", "The number of likes on the comment."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q11: Facade Pattern for External APIs
    {
        q: "To integrate with various external services (e.g., image resizing, content moderation, geo-location lookup) and present a unified interface to the core system, the LLD should use the:",
        options: ["Factory Pattern", "Facade Pattern", "Proxy Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q12: Singleton Justification
    {
        q: "The `ContentModerationPolicy` component, which defines system-wide rules for acceptable content, should typically be implemented as a Singleton because:",
        options: ["It ensures that only one set of policies is enforced consistently across all services.", "It allows multiple policies to run concurrently.", "It guarantees high throughput.", "It makes the class inheritable."],
        answerIndex: 0,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q13: Data Structure for Timeline Retrieval
    {
        q: "To retrieve the latest posts for a user's timeline in reverse chronological order efficiently, the underlying storage index for the feed should be ordered by:",
        options: ["Post ID (random).", "The Post's creation timestamp (descending).", "The User ID.", "The number of comments."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q14: Interface Segregation Principle (ISP)
    {
        q: "If the monolithic `IUserProfile` interface includes `getFriendList()` (for friends) and `getSystemStats()` (only for admins), ISP suggests separating it into interfaces such as:",
        options: ["`IUserViewableProfile` and `IAdminAuditableProfile`.", "`IComment` and `IPost`.", "`IReport` and `INotification`.", "`ITimeline` and `IMedia`."],
        answerIndex: 0,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q15: Builder Pattern Use Case
    {
        q: "The creation of a complex, multi-part object like a `Notification` (involving sender, recipient, type, context link, read status, and delivery channels) is best managed using the:",
        options: ["Prototype Pattern", "Builder Pattern", "Interpreter Pattern", "Strategy Pattern"],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q16: Data Structure for Search/Tagging
    {
        q: "For efficient searching of users by username prefix or matching posts by hashtag, the search service should rely on a data structure optimized for prefix matching, such as a:",
        options: ["Simple Stack.", "Trie (Prefix Tree) or specialized search index.", "Linked List.", "Max Heap."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Hard"
    },

    // Q17: Concurrency (Friend Request Acceptance)
    {
        q: "When a user accepts a friend request, why must the dual updates (marking the request as accepted AND updating both users' relationship lists) be atomic?",
        options: ["To avoid network latency.", "To ensure the relationship status is consistent for both users and prevents 'half-friendships'.", "To simplify the UI.", "To increase the database size."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q18: Liskov Substitution Principle (LSP)
    {
        q: "If `PrivateGroup` and `PublicGroup` inherit from the base `Group` class, LSP mandates that the `GroupManager` can process either subtype correctly, provided:",
        options: ["The groups have the same number of members.", "The subclasses correctly implement and adhere to the contract of the base `Group` class methods.", "They use the same profile picture.", "The system is always running."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q19: Factory Method for Feed Item Rendering
    {
        q: "A `FeedItemRendererFactory` is used by the front-end to create the appropriate display component (e.g., `TextRenderer`, `VideoRenderer`) based on the content type of the retrieved post. This adheres to:",
        options: ["The Memento Pattern.", "The Open-Closed Principle (OCP).", "The Adapter Pattern.", "The Observer Pattern."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q20: Error Handling (Invalid User ID)
    {
        q: "If the `RelationshipManager` attempts to process a friend request using a non-existent User ID, it should:",
        options: ["Automatically create a new user account.", "Throw a specific `UserNotFoundException` or return a corresponding error code.", "Ignore the request silently.", "Block the requesting user."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q21: Abstraction (IRepository)
    {
        q: "Defining an `IPostRepository` interface (implemented by `SQLPostStore` and `NoSQLPostStore`) allows the `FeedService` to access post data uniformly, regardless of the underlying database technology. This is an example of:",
        options: ["Tight coupling.", "Polymorphism and Abstraction.", "SRP violation.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q22: Chain of Responsibility Use Case
    {
        q: "The content validation pipeline applied to a new post (Check Profanity -> Check Spam Links -> Check Copyright Violations) can be modeled as a sequence of handlers using the:",
        options: ["Factory Pattern", "Chain of Responsibility Pattern", "Observer Pattern", "State Pattern"],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Medium"
    },

    // Q23: Encapsulation (User Password Hash)
    {
        q: "The user's password hash in the `User` entity must be stored as a private field, accessible only through controlled methods like `verifyPassword()`. This principle is:",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "LSP Violation"],
        answerIndex: 2,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q24: Data Structure for Notification Queue
    {
        q: "To ensure notifications are processed and delivered in the order they were generated, the `NotificationService` relies on a structure optimized for ordered processing, such as a:",
        options: ["Singly Linked List.", "FIFO Queue or Message Queue.", "Stack.", "Hash Map."],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Easy"
    },

    // Q25: Modeling the User Profile (Composite)
    {
        q: "The `UserProfile` entity contains several sub-components like `PhotoAlbum`, `FriendList`, and `ActivityLog`. Treating the profile as a whole and these parts as individual objects is an application of the:",
        options: ["Flyweight Pattern", "Composite Pattern", "Adapter Pattern", "Bridge Pattern"],
        answerIndex: 1,
        chapter: "19: Design a Social Network like Facebook",
        difficulty: "Hard"
    }
];

export { chapter_19_quiz_data };