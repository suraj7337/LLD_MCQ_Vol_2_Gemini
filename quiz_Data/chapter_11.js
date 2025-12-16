// Data structure for the quiz: 25 questions focused on Chapter 11: Design Tic Tac Toe Game
const chapter_11_quiz_data = [
    // --- CHAPTER 11: DESIGN TIC TAC TOE GAME (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Data Structure for Board
    {
        q: "What is the most common and efficient data structure for modeling the 3x3 game board in Tic Tac Toe?",
        options: ["A singly linked list.", "A 2D Array or List of Lists (3x3 grid).", "A Hash Map mapping coordinates to symbols.", "A queue."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q2: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the logic for checking if a win condition has been met should reside in which component, separate from the UI or Player classes?",
        options: ["`GameController`", "`WinConditionChecker` or `BoardAnalyzer`", "`Player` class", "`MoveCommand` class"],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q3: Design Pattern for Game Flow
    {
        q: "Which design pattern is best suited for managing the different phases of a game (e.g., Player X Turn, Player O Turn, Game Over - Win, Game Over - Draw)?",
        options: ["Factory Pattern", "Strategy Pattern", "State Pattern", "Observer Pattern"],
        answerIndex: 2,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q4: Modeling Moves (Command Pattern)
    {
        q: "To allow for undo functionality and decoupled execution, each player action (placing a mark on the board) should be encapsulated using the:",
        options: ["Adapter Pattern", "Command Pattern", "Facade Pattern", "Singleton Pattern"],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q5: Decoupling Input/Output (DIP)
    {
        q: "The `GameController` should interact with the display system (CLI or GUI) via a high-level abstraction like `IUserInterface` rather than a concrete `ConsoleUI`. This follows:",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "Law of Demeter", "Interface Segregation Principle (ISP)"],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q6: Design Pattern for Win Checking
    {
        q: "If the game were extended to support different sized boards (e.g., 4x4, 5x5), the algorithms for determining a win (rows, columns, diagonals) could be organized using the:",
        options: ["Iterator Pattern", "Strategy Pattern", "Memento Pattern", "Decorator Pattern"],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q7: Game State Data
    {
        q: "The primary information stored within the `GameState` object, which is passed between turns, must minimally include:",
        options: ["A list of all past winner names.", "The current configuration of the game board and whose turn it is.", "The time elapsed since the game started.", "The player's email addresses."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q8: Modeling Players (Inheritance/LSP)
    {
        q: "If `HumanPlayer` and `AIPlayer` both inherit from an abstract `Player` class, LSP ensures that the `GameController` can execute `makeMove(board)` on either type without special case handling, provided:",
        options: ["Both players use the same token (X or O).", "The derived classes fulfill the contract defined in the base `Player` class.", "The board size is always 3x3.", "The game is played in single-threaded mode."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q9: Singleton Use Case
    {
        q: "Which component, if present, might logically be implemented as a Singleton to ensure global access and consistency across the application instance (e.g., for logging)?",
        options: ["`Board` object", "`Player` instance", "`GameLogger` or `ConfigManager`", "`MoveCommand` instance"],
        answerIndex: 2,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q10: Decoupling Turn Logic
    {
        q: "In the State Pattern, the logic determining which player goes next and transitioning the state should be handled by the:",
        options: ["`Board` class.", "`GameContext` (or `Game` class) delegating to the current `TurnState`.", "`Player` class.", "`WinConditionChecker`."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q11: LLD for Undo/Redo History
    {
        q: "To support the undo functionality enabled by the Command Pattern, the `GameController` needs to maintain a data structure for storing executed `MoveCommand` objects. This structure is typically a:",
        options: ["Hash Set.", "Stack.", "Queue.", "Circular Buffer."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q12: Interface Segregation Principle (ISP)
    {
        q: "If the `IBoard` interface contains methods like `drawBoard()` (for UI) and `getAvailableMoves()` (for logic), ISP suggests separating it into interfaces such as:",
        options: ["`IGameSettings` and `IBoard`.", "`IBoardRenderer` and `IBoardLogic`.", "`IPlayer` and `IObserver`.", "`IMove` and `ICommand`."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Hard"
    },

    // Q13: Factory Method Use Case
    {
        q: "A `PlayerFactory` is useful to create and configure different types of players (Human, Easy AI, Hard AI) based on a configuration setting passed to the game. This adheres to:",
        options: ["The Singleton Pattern.", "The Open-Closed Principle (OCP).", "The Facade Pattern.", "The Memento Pattern."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q14: Error Handling (Invalid Move)
    {
        q: "If a `Player` tries to place a mark on an occupied cell, the appropriate LLD response from the `GameController` should be:",
        options: ["Ignore the move and continue to the next turn.", "Log the error and allow the current player to retry the move.", "Immediately end the game with a loss for that player.", "Throw a fatal system error."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q15: Modeling the Cell
    {
        q: "The individual cell within the board grid should primarily store:",
        options: ["The coordinates and a reference to the main game object.", "Only the current mark (X, O, or Empty).", "The total number of moves made so far.", "The timestamp of the last move."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q16: Open-Closed Principle (OCP - AI)
    {
        q: "To easily swap out the minimax AI with a simpler random AI without changing the `GameController` or `Player` classes, the AI logic should be injected into the `AIPlayer` using:",
        options: ["Inheritance.", "Composition and the Strategy Pattern.", "A global static method.", "A public field."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Hard"
    },

    // Q17: Decoupling Game Logic
    {
        q: "The `GameController` acts as a central hub, receiving commands from players and delegating tasks (like updating the board or checking for a win) to specialized objects. This structural pattern is known as:",
        options: ["Mediator Pattern", "Bridge Pattern", "Flyweight Pattern", "Decorator Pattern"],
        answerIndex: 0,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q18: Modeling Game Configuration
    {
        q: "Settings like board size, number of players, and winning line length should be grouped into a dedicated, potentially immutable, class called:",
        options: ["`GameSettings` or `GameConfig`.", "`MoveHistory`.", "`Cell`.", "`PlayerX`."],
        answerIndex: 0,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q19: OOPS Principle for Internal Board State
    {
        q: "The 2D array representing the board grid should be a private field within the `Board` class, exposing only methods like `setMark(x, y, mark)`. This enforces:",
        options: ["Polymorphism.", "Encapsulation.", "Inheritance.", "Abstraction violation."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q20: Finalizing Game Logic
    {
        q: "Upon detecting a win or a draw, the `GameController` should transition the system to the `GameOverState`. This state should be responsible for:",
        options: ["Starting a new game immediately.", "Handling cleanup and displaying the final result to the user.", "Allowing the user to make one more move.", "Changing the board size."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q21: Memento Pattern Use Case
    {
        q: "If the Command Pattern is used for moves, which pattern is often used alongside it to store the board's state before a move, enabling the undo operation to easily revert the state?",
        options: ["Observer Pattern.", "Facade Pattern.", "Memento Pattern.", "Builder Pattern."],
        answerIndex: 2,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q22: Data Modeling for Multi-Player (online)
    {
        q: "In an online multiplayer version, the `GameSession` object must uniquely store a list of associated players and:",
        options: ["The entire history of all games ever played.", "A unique session ID to link clients to the game state.", "The default theme color.", "The maximum possible score."],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Easy"
    },

    // Q23: Abstraction (ICommand Interface)
    {
        q: "The `IMoveCommand` interface should minimally define two methods: `execute()` and `undo()`. This interface is a strong example of:",
        options: ["High cohesion.", "LSP violation.", "Weak coupling.", "Abstraction."],
        answerIndex: 3,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    },

    // Q24: Complexity of Win Check
    {
        q: "For an NxN board, the time complexity of the most efficient win checking algorithm (after a move is made) should ideally be limited to:",
        options: ["O(N^2) (checking the whole board)", "O(1) (only checking the row/col/diagonal containing the last move)", "O(N^3)", "O(log N)"],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Hard"
    },

    // Q25: Façade Pattern for Game Start
    {
        q: "To initialize a new game (setting up players, creating the board, setting initial state) with a single, simple call, the LLD should use the:",
        options: ["Builder Pattern", "Facade Pattern", "Proxy Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "11: Design Tic Tac Toe Game",
        difficulty: "Medium"
    }
];

export { chapter_11_quiz_data };