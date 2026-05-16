export interface TopicSection {
  title: string
  content: string
}

export interface Topic {
  id: string
  title: string
  shortDescription: string
  colorPalette: string
  iconName: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  beginnerExplanation: string
  analogy: string
  inDepthSections: TopicSection[]
  codeExample: string
  codeExplanation: string
  keyConcepts: string[]
  whenToUse: string
  steps: string[]
}

export const topics: Topic[] = [
  {
    id: "oop",
    title: "Object-Oriented Programming (OOP)",
    shortDescription: "Organize code with classes, objects, and inheritance",
    colorPalette: "blue",
    iconName: "LuBox",
    difficulty: "Beginner",
    beginnerExplanation:
      "Object-Oriented Programming (OOP) is a way of writing code where you think about your program as a collection of \"objects\" that talk to each other. Each object is like a little machine that knows how to do certain things and remembers certain information. Think of it like building with LEGO blocks: each block (object) has its own shape and purpose, but they all snap together to make something bigger. In Roblox, everything you see is already an object: a Part, a Model, a Player. OOP teaches you how to create your OWN objects with their own rules and behaviors, instead of just using the ones Roblox gives you.",
    analogy:
      "Imagine you are running a pizza restaurant. You have a recipe (class) for making pizza. Every time you follow that recipe, you get a new pizza (object). Each pizza has the same basic structure (crust, sauce, cheese) but can have different toppings (properties). You can also have a special recipe (child class) that inherits everything from the basic pizza recipe but adds its own twist, like a DeepDishPizza that has a thicker crust. The recipe is the CLASS, the pizza you actually eat is the OBJECT, and the special recipe is INHERITANCE.",
    inDepthSections: [
      {
        title: "Classes and Metatables",
        content:
          "In Lua, OOP is implemented using metatables. A metatable is a regular Lua table that controls how another table behaves under certain operations. When you set a metatable's __index field to another table, Lua will look up missing keys in that table. This is the foundation of class-like behavior. A class is essentially a table that serves as a blueprint: it defines methods (functions) and default properties. When you create a new object, you set the class as the object's metatable via __index, so the object inherits all the class methods automatically.",
      },
      {
        title: "Constructors and self",
        content:
          "The constructor (usually called .new()) is a function that creates a new object instance. It allocates a new table, sets default values, attaches the metatable, and returns the object. The 'self' keyword in Lua refers to the current object instance, similar to 'this' in other languages. When you use the colon syntax (object:method()), Lua automatically passes the object as the first argument, which becomes 'self' inside the method. This is syntactic sugar for object.method(object).",
      },
      {
        title: "Inheritance",
        content:
          "Inheritance lets you create a new class that reuses, extends, or modifies the behavior of an existing class. In Lua, you achieve this by setting the parent class as the child class's metatable via __index. When the child object looks up a method, Lua first checks the child's table, then the child's metatable (child class), then the child class's metatable (parent class), forming a chain. This means a child class automatically gets all parent methods unless it overrides them with its own version.",
      },
      {
        title: "Encapsulation",
        content:
          "Encapsulation means hiding internal details and only exposing a clean interface. In Lua, there is no built-in 'private' keyword, but you can achieve encapsulation through closures: local variables defined inside the constructor are only accessible to the methods defined in the same scope. This creates truly private state that external code cannot touch. A simpler convention is using an underscore prefix (e.g., _health) to signal that a property is internal and should not be modified directly, though this is not enforced by the language.",
      },
      {
        title: "Polymorphism",
        content:
          "Polymorphism means 'many forms.' It allows different objects to respond to the same method call in their own way. In Roblox Lua, if both a Warrior and a Mage class have an :Attack() method, calling :Attack() on either object will execute the correct version for that specific type. This works naturally with metatables because each object's __index chain points to its own class, so the method lookup resolves to the right implementation. You do not need explicit interfaces or virtual keywords like in C++ or Java.",
      },
    ],
    codeExample: `-- Define a class using a metatable
local Enemy = {}
Enemy.__index = Enemy

-- Constructor
function Enemy.new(name, health, damage)
    local self = setmetatable({}, Enemy)
    self.name = name
    self.health = health
    self.maxHealth = health
    self.damage = damage
    self.isAlive = true
    return self
end

-- Methods
function Enemy:TakeDamage(amount)
    self.health = math.max(0, self.health - amount)
    if self.health <= 0 then
        self.isAlive = false
        print(self.name .. " has been defeated!")
    end
end

function Enemy:Heal(amount)
    self.health = math.min(self.maxHealth, self.health + amount)
end

function Enemy:Attack(target)
    if self.isAlive then
        print(self.name .. " attacks " .. target.name .. " for " .. self.damage .. " damage!")
        target:TakeDamage(self.damage)
    end
end

-- Inheritance: Boss extends Enemy
local Boss = setmetatable({}, {__index = Enemy})
Boss.__index = Boss

function Boss.new(name, health, damage, specialAbility)
    local self = Enemy.new(name, health, damage)
    setmetatable(self, Boss)
    self.specialAbility = specialAbility
    self.phase = 1
    return self
end

-- Override Attack method (Polymorphism)
function Boss:Attack(target)
    if self.health < self.maxHealth * 0.5 then
        self.phase = 2
        print(self.name .. " enters Phase 2! Uses " .. self.specialAbility .. "!")
    end
    -- Call parent method using the class directly
    Enemy.Attack(self, target)
end

-- Usage
local goblin = Enemy.new("Goblin", 50, 10)
local dragon = Boss.new("Dragon", 200, 25, "Fire Breath")
goblin:Attack(dragon)
dragon:Attack(goblin)`,
    codeExplanation:
      "This example shows the full OOP pipeline: a base Enemy class with a constructor, methods, and encapsulated state; a Boss class that inherits from Enemy using metatable chaining; and polymorphism where Boss overrides the :Attack() method while still being able to call the parent version. The setmetatable({}, Enemy) line is the key: it makes the new object 'inherit' all Enemy methods through __index lookup.",
    keyConcepts: [
      "Metatables and __index are the foundation of OOP in Lua",
      "Constructors (.new()) create object instances with default values",
      "The colon syntax (obj:method()) automatically passes 'self'",
      "Inheritance chains via nested metatables allow method reuse",
      "Closures provide true private state; underscore prefix is a convention",
      "Polymorphism works naturally through metatable method resolution",
    ],
    whenToUse:
      "Use OOP when you have entities with clear identity and behavior (enemies, players, weapons, NPCs). It excels when objects need to maintain their own state and respond to the same interface differently. Avoid OOP when you have thousands of homogeneous data points that just need processing -- Data-Oriented Design is better there.",
    steps: [
      "Understand metatables and __index",
      "Write a basic class with .new() constructor",
      "Add methods using colon syntax",
      "Implement inheritance with metatable chains",
      "Use polymorphism for shared interfaces",
    ],
  },
  {
    id: "dod",
    title: "Data-Oriented Design (DOD)",
    shortDescription: "Optimize for CPU cache by organizing data contiguously",
    colorPalette: "orange",
    iconName: "LuDatabase",
    difficulty: "Intermediate",
    beginnerExplanation:
      "Data-Oriented Design (DOD) is a completely different way of thinking about your code. Instead of asking 'what objects do I have?', you ask 'what DATA do I have, and how does it flow through my program?' The key insight is that modern CPUs are incredibly fast at processing data that is packed tightly together in memory, but very slow at jumping around to find scattered pieces. Imagine you are a librarian: OOP is like having each book on its own shelf in a different room (you have to walk to each room). DOD is like having all the books you need on one shelf right next to each other (you just slide along the shelf). In Roblox, this matters when you have hundreds or thousands of things to update every frame, like particles, bullets, or NPC health bars.",
    analogy:
      "Think of a grocery store. OOP is like each customer having their own shopping cart with all their items mixed together -- milk, bread, apples, soap all in one cart. If you want to count how much milk the store sold, you have to dig through every single cart. DOD is like the store's back room: all the milk is on one shelf, all the bread on another, all the apples in another crate. When you need to count milk, you just go to the milk shelf and count. The data is organized by WHAT IT IS, not by WHO OWNS IT. This is dramatically faster when you need to process large amounts of the same type of data.",
    inDepthSections: [
      {
        title: "Structure of Arrays vs Array of Structures",
        content:
          "The core of DOD is the Structure of Arrays (SoA) pattern. Traditional OOP uses an Array of Structures (AoS): each object is a table containing all its properties, and you have an array of these tables. SoA flips this: instead of one array of objects, you have separate arrays for each property. All health values in one array, all positions in another, all velocities in another. When your loop only needs health values, the CPU loads a contiguous block of health data into cache, and the loop runs at full speed without cache misses.",
      },
      {
        title: "Cache Locality and Why It Matters",
        content:
          "Modern CPUs do not read memory one byte at a time. They read in 64-byte chunks called cache lines. When you access one piece of data, the entire cache line is loaded. If the next piece of data you need is adjacent in memory, it is already in cache -- this is a cache hit, and it is extremely fast. If the data is somewhere else in memory, you get a cache miss, which can be 100-200x slower. In Lua tables, each key-value pair is a separate heap allocation, so iterating over an array of tables causes constant cache misses. Flat number arrays avoid this problem entirely.",
      },
      {
        title: "Batch Processing",
        content:
          "DOD encourages batch processing: instead of updating each entity one at a time with all its logic, you update ALL entities for one specific operation, then move to the next operation. First update all positions, then check all collisions, then apply all damage. This keeps the relevant data in cache for the entire batch. In Roblox, this means you might have one loop that moves all 500 bullets, then another loop that checks all 500 bullets for collisions, rather than a per-bullet update function that does everything for one bullet before moving to the next.",
      },
      {
        title: "DOD in Lua: Practical Constraints",
        content:
          "Lua tables are hash maps under the hood, so true SoA with C-level cache performance is not possible in pure Lua. However, the principle still helps: using flat arrays of numbers (which LuaJIT can optimize into native arrays) and separating data by type still reduces table lookups and improves iteration speed. In Roblox's Lua 5.1 environment, the biggest wins come from reducing table allocations, avoiding __index metamethod calls in hot loops, and using numeric for-loops over ipairs. The mental model of DOD -- organizing data by how it is accessed -- still guides you toward better-performing code even within Lua's constraints.",
      },
      {
        title: "When DOD Outperforms OOP",
        content:
          "DOD shines when you have many entities with identical data layouts that all need the same processing. Examples: 1000 particles that all need position + velocity updates, 500 bullets that all need movement + collision checks, 200 NPCs that all need pathfinding + animation updates. OOP shines when entities have complex, diverse behaviors and identity matters more than throughput. The best architectures often combine both: OOP for high-level game objects, DOD for the hot inner loops that process thousands of homogeneous elements.",
      },
    ],
    codeExample: `-- Array of Structures (OOP style) - SLOWER for bulk processing
local enemies_oop = {}
for i = 1, 1000 do
    enemies_oop[i] = {
        health = 100,
        x = math.random() * 100,
        y = math.random() * 100,
        velocityX = 0,
        velocityY = 0,
        isAlive = true,
        name = "Goblin" .. i,
        lootTable = {"Sword", "Shield"},
        questDialogue = "I will defeat you!",
    }
end

-- Structure of Arrays (DOD style) - FASTER for bulk processing
local enemies_dod = {
    health = {},
    x = {},
    y = {},
    velocityX = {},
    velocityY = {},
    isAlive = {},
    -- Only include what the hot loop needs!
}

for i = 1, 1000 do
    enemies_dod.health[i] = 100
    enemies_dod.x[i] = math.random() * 100
    enemies_dod.y[i] = math.random() * 100
    enemies_dod.velocityX[i] = 0
    enemies_dod.velocityY[i] = 0
    enemies_dod.isAlive[i] = true
end

-- OOP update: touches ALL fields, even unused ones
for i, enemy in ipairs(enemies_oop) do
    if enemy.isAlive then
        enemy.x = enemy.x + enemy.velocityX
        enemy.y = enemy.y + enemy.velocityY
    end
end

-- DOD update: only touches position + velocity data
local ex, ey, evx, evy, ealive =
    enemies_dod.x, enemies_dod.y,
    enemies_dod.velocityX, enemies_dod.velocityY,
    enemies_dod.isAlive

for i = 1, #enemies_dod.health do
    if ealive[i] then
        ex[i] = ex[i] + evx[i]
        ey[i] = ey[i] + evy[i]
    end
end

-- DOD batch damage: only touches health + isAlive
local ehp = enemies_dod.health
for i = 1, #ehp do
    if ealive[i] then
        ehp[i] = ehp[i] - 10
        if ehp[i] <= 0 then
            ealive[i] = false
        end
    end
end`,
    codeExplanation:
      "The OOP version stores all properties in one table per enemy, so iterating over 1000 enemies means the CPU jumps between 1000 different table objects in memory. The DOD version stores each property in its own flat array, so the movement loop only touches the x, y, velocityX, and velocityY arrays -- all contiguous in memory. The local aliases (ex, ey, etc.) avoid repeated table lookups in the hot loop. Notice how the DOD damage loop only needs health and isAlive arrays, completely ignoring position data.",
    keyConcepts: [
      "Structure of Arrays (SoA) separates each property into its own array",
      "Cache locality: contiguous data is dramatically faster to process",
      "Batch processing: update all entities for one operation, then the next",
      "Only include data the hot loop actually needs in the tight arrays",
      "Local variable aliases reduce table lookups in hot loops",
      "DOD and OOP can coexist: use DOD for hot inner loops, OOP for game logic",
    ],
    whenToUse:
      "Use DOD when you have hundreds or thousands of homogeneous entities that all need the same processing every frame: particles, bullets, health bars, simple NPCs. It is the go-to pattern for any system where throughput matters more than individual entity identity. Avoid DOD when entities have highly diverse behaviors or when the entity count is small enough that cache performance is irrelevant.",
    steps: [
      "Understand cache lines and memory layout",
      "Convert Array of Structures to Structure of Arrays",
      "Write batch-processing loops instead of per-entity updates",
      "Profile to find hot loops that benefit from DOD",
      "Combine DOD hot loops with OOP game logic",
    ],
  },
  {
    id: "ecs",
    title: "Entity Component System (ECS)",
    shortDescription: "Compose behavior from reusable data components",
    colorPalette: "teal",
    iconName: "LuPuzzle",
    difficulty: "Intermediate",
    beginnerExplanation:
      "Entity Component System (ECS) is a pattern that breaks your game into three pieces: Entities, Components, and Systems. An Entity is just an ID number -- it has no behavior and no data of its own. A Component is a small chunk of data (like Health, Position, or Renderable). A System is a function that processes all entities that have a specific set of components. The magic is COMPOSITION: instead of deciding 'this is an Enemy' and giving it a fixed set of abilities, you say 'this entity has Health + Position + AI + Renderable' and the relevant systems automatically process it. Want to make the enemy also fly? Just add a Flying component. No class hierarchy changes needed.",
    analogy:
      "Think of ECS like a restaurant kitchen. Entities are the order tickets -- they are just numbers with no food on them. Components are the ingredients: each ticket might have 'needs pasta', 'needs sauce', 'needs cheese' written on it. Systems are the chefs: the Pasta Chef looks at ALL tickets that say 'needs pasta' and cooks pasta for each one. The Sauce Chef looks at ALL tickets that say 'needs sauce' and adds sauce. No single chef needs to know the whole recipe -- each one just does their part. If a new order comes in that also needs 'garlic bread', you just add that component to the ticket and the Garlic Bread Chef automatically handles it. You did not have to retrain any chefs or change the kitchen layout.",
    inDepthSections: [
      {
        title: "Entities as Pure IDs",
        content:
          "In a pure ECS, an entity is nothing more than a unique identifier, typically an integer. It has no table, no methods, no behavior. The entity ID is used as a key to look up which components belong to it. This is fundamentally different from OOP where an object IS its data and methods. In ECS, the entity is just a name tag; the actual data lives in component storage, and the behavior lives in systems. This separation means you can add or remove components at runtime without any class hierarchy changes.",
      },
      {
        title: "Components as Pure Data",
        content:
          "A component is a small, focused data container. HealthComponent holds currentHealth and maxHealth. PositionComponent holds x, y, z. A component should NOT have methods or logic -- it is just data. This is the key distinction from OOP: components are bags of data, not objects with behavior. Storing components contiguously (all Health components in one array) naturally leads to DOD-friendly data layout. Each component type has its own storage, and systems iterate over that storage directly.",
      },
      {
        title: "Systems as Pure Logic",
        content:
          "A system is a function (or a set of functions) that operates on all entities possessing a specific set of components. The MovementSystem processes all entities that have both Position and Velocity. The RenderSystem processes all entities that have both Position and Renderable. Systems do not care about what an entity 'is' -- they only care about what components it 'has.' This makes systems highly reusable and easy to reason about. A system can be as simple as a single function that runs every frame, or as complex as a full physics engine.",
      },
      {
        title: "Archetypes and Queries",
        content:
          "An archetype is the unique combination of component types an entity has. Entities with the same archetype can be stored together contiguously, which is ideal for cache performance. A query (or view) selects all entities matching a component signature. For example, a query for 'Position AND Velocity' returns all entities that have both components, regardless of what other components they also have. Archetype-based ECS implementations group entities by archetype for maximum iteration speed, while sparse-set implementations use bitmasks for flexible queries.",
      },
      {
        title: "ECS in Roblox Lua",
        content:
          "Roblox does not have a built-in ECS, but you can implement one. A simple approach uses a World table that maps component names to sparse arrays indexed by entity ID. Systems query the World for entities with the required components. For better performance, you can use archetype-based storage where entities with the same component set are packed into contiguous arrays. Libraries like ECS-Explorer and matter (by LPGhatguy) provide more complete ECS implementations for Roblox. The key trade-off is flexibility vs. performance: sparse-set ECS is flexible but slower, archetype-based ECS is fast but requires more bookkeeping.",
      },
    ],
    codeExample: `-- Simple ECS Implementation for Roblox

-- World: central storage for all entities and components
local World = {
    nextId = 1,
    components = {},  -- componentName -> { [entityId] = data }
    entities = {},     -- entityId -> set of component names
}

-- Create a new entity (just an ID)
function World.CreateEntity()
    local id = World.nextId
    World.nextId = World.nextId + 1
    World.entities[id] = {}
    return id
end

-- Add a component to an entity
function World.AddComponent(entityId, componentName, data)
    if not World.components[componentName] then
        World.components[componentName] = {}
    end
    World.components[componentName][entityId] = data or {}
    World.entities[entityId][componentName] = true
end

-- Remove a component from an entity
function World.RemoveComponent(entityId, componentName)
    if World.components[componentName] then
        World.components[componentName][entityId] = nil
    end
    World.entities[entityId][componentName] = nil
end

-- Query: get all entities with the specified components
function World.Query(...)
    local required = {...}
    local results = {}
    for entityId, componentSet in pairs(World.entities) do
        local hasAll = true
        for _, compName in ipairs(required) do
            if not componentSet[compName] then
                hasAll = false
                break
            end
        end
        if hasAll then
            local entityData = {}
            for _, compName in ipairs(required) do
                entityData[compName] = World.components[compName][entityId]
            end
            results[entityId] = entityData
        end
    end
    return results
end

-- === COMPONENTS (pure data) ===
-- Health: { current: number, max: number }
-- Position: { x: number, y: number, z: number }
-- Velocity: { x: number, y: number, z: number }
-- Renderable: { model: Instance }

-- === SYSTEMS (pure logic) ===

-- MovementSystem: updates Position based on Velocity
local function MovementSystem(dt)
    for entityId, data in pairs(World.Query("Position", "Velocity")) do
        data.Position.x = data.Position.x + data.Velocity.x * dt
        data.Position.y = data.Position.y + data.Velocity.y * dt
        data.Position.z = data.Position.z + data.Velocity.z * dt
    end
end

-- DamageSystem: applies damage and removes destroyed entities
local function DamageSystem(damageAmount)
    for entityId, data in pairs(World.Query("Health")) do
        data.Health.current = data.Health.current - damageAmount
        if data.Health.current <= 0 then
            -- Remove all components (destroys entity)
            for compName, _ in pairs(World.entities[entityId]) do
                World.RemoveComponent(entityId, compName)
            end
            World.entities[entityId] = nil
        end
    end
end

-- RenderSystem: syncs Position to Roblox Part CFrame
local function RenderSystem()
    for entityId, data in pairs(World.Query("Position", "Renderable")) do
        data.Renderable.model.CFrame = CFrame.new(
            data.Position.x,
            data.Position.y,
            data.Position.z
        )
    end
end

-- === USAGE ===
local player = World.CreateEntity()
World.AddComponent(player, "Health", { current = 100, max = 100 })
World.AddComponent(player, "Position", { x = 0, y = 10, z = 0 })
World.AddComponent(player, "Velocity", { x = 5, y = 0, z = 3 })
World.AddComponent(player, "Renderable", { model = workspace.PlayerModel })

-- Add flying capability without changing any class hierarchy
World.AddComponent(player, "Flying", { altitude = 50, speed = 20 })

-- Game loop
RunService.Heartbeat:Connect(function(dt)
    MovementSystem(dt)
    RenderSystem()
end)`,
    codeExplanation:
      "This shows a minimal ECS: World stores components in a sparse map (component name -> entity ID -> data). Entities are just IDs. Systems are plain functions that query the World for entities with specific component sets. Notice how adding 'Flying' to the player requires zero changes to any existing system or entity definition -- a new FlyingSystem just queries for entities with Flying + Position. This is the power of composition over inheritance.",
    keyConcepts: [
      "Entities are pure IDs with no data or behavior",
      "Components are pure data containers with no logic",
      "Systems are pure functions that process entities by component signature",
      "Composition over inheritance: add capabilities by adding components",
      "Queries select entities matching a component set",
      "Archetype storage groups same-component entities for cache performance",
    ],
    whenToUse:
      "Use ECS when you need maximum flexibility in composing entity behavior at runtime. It excels in games with many entity types that share common capabilities (enemies that can also fly, players that can also take damage, items that can also move). ECS avoids the deep inheritance hierarchies that plague complex OOP game code. Avoid ECS for simple games with few entity types, or when your team is not comfortable with the data-oriented mindset.",
    steps: [
      "Understand the Entity-Component-System separation",
      "Implement a World with component storage",
      "Write queries to select entities by component set",
      "Create systems as pure functions over query results",
      "Compose complex entities by adding components at runtime",
    ],
  },
  {
    id: "fsm",
    title: "Finite State Machines (FSM)",
    shortDescription: "Model behavior as discrete states with transitions",
    colorPalette: "red",
    iconName: "LuCog",
    difficulty: "Beginner",
    beginnerExplanation:
      "A Finite State Machine (FSM) is a way to organize behavior where something can only be in ONE state at a time, and it switches between states based on specific rules. Think of a traffic light: it can be Red, Yellow, or Green. It is never two colors at once. When the timer runs out, Red becomes Green, Green becomes Yellow, Yellow becomes Red. That is a state machine! In Roblox, FSMs are incredibly useful for AI: an NPC can be Idle, Patrolling, Chasing, Attacking, or Dead. Each state has its own behavior, and the NPC switches between them based on what happens (sees player -> Chase, close enough -> Attack, player escapes -> Patrol).",
    analogy:
      "Think of a vending machine. It has states: Waiting for Money, Selecting Item, Dispensing, Out of Stock. You can only select an item AFTER you insert money -- pressing the button in the 'Waiting for Money' state does nothing. Each state has its own rules about what inputs it responds to and what state comes next. The vending machine is ALWAYS in exactly one state, and every possible transition is defined in advance. If someone tries to do something unexpected (like pressing a button before paying), the machine simply ignores it because that input is not valid in the current state. This predictability is what makes FSMs so powerful for game AI.",
    inDepthSections: [
      {
        title: "States, Transitions, and Events",
        content:
          "A state is a discrete mode of behavior. While in a state, the entity follows that state's logic (e.g., in 'Patrol' state, the NPC walks between waypoints). A transition is a directed connection from one state to another, triggered by an event or condition. An event is something that happens (player spotted, health low, timer expired) that may cause a transition. The FSM checks events against the current state's transition rules: if a matching transition exists, the FSM switches to the target state; otherwise, the event is ignored.",
      },
      {
        title: "State Logic: Enter, Update, Exit",
        content:
          "Well-designed states have three phases: OnEnter runs once when the state becomes active (play animation, set variables). OnUpdate runs every frame while the state is active (move, check conditions). OnExit runs once when leaving the state (clean up, stop animations). This separation ensures setup and teardown happen reliably. Without OnExit, a 'Chasing' state might leave a debug trail visible even after the NPC switches to 'Attacking'. Without OnEnter, the 'Attacking' state might not play its attack animation.",
      },
      {
        title: "Transition Tables",
        content:
          "A transition table is a data structure that maps (currentState, event) -> nextState. Instead of hardcoding transitions with if-else chains, you define them in a table. This makes the FSM's behavior easy to read and modify. Adding a new transition is just adding a row to the table. Transition tables also make it easy to visualize the FSM as a directed graph, which is invaluable for debugging complex AI behavior.",
      },
      {
        title: "Hierarchical FSMs (HFSM)",
        content:
          "When FSMs get complex, you can nest states: a 'Combat' super-state contains 'Approach', 'Attack', 'Retreat' sub-states. The super-state handles shared logic (detecting the player died) while sub-states handle specific behavior. This reduces the number of transitions because shared transitions live on the super-state. In Roblox, HFSMs are common for boss AI where a boss has major phases (Phase 1, Phase 2) and each phase has its own sub-states.",
      },
      {
        title: "FSM Pitfalls",
        content:
          "The biggest pitfall is state explosion: as you add more states and transitions, the number of connections grows quadratically. A 5-state FSM might have 25 transitions; a 10-state FSM could have 100. This is where HFSMs or Behavior Trees become necessary. Another pitfall is forgetting to handle all events in all states -- if an 'OnDamaged' event fires while in 'Dead' state and there is no transition, the FSM should either ignore it or have a catch-all handler. Always define what happens for unexpected events.",
      },
    ],
    codeExample: `-- Finite State Machine for NPC AI

local NPC = {}
NPC.__index = NPC

-- Define states with Enter, Update, Exit
local States = {
    Idle = {
        OnEnter = function(self)
            self.npc:PlayAnimation("Idle")
            self.idleTimer = 0
        end,
        OnUpdate = function(self, dt)
            self.idleTimer = self.idleTimer + dt
            -- After 3 seconds, start patrolling
            if self.idleTimer > 3 then
                self:Transition("Patrol")
            end
            -- If player is nearby, chase
            if self:DistanceToPlayer() < 20 then
                self:Transition("Chase")
            end
        end,
        OnExit = function(self)
            self.idleTimer = 0
        end,
    },
    Patrol = {
        OnEnter = function(self)
            self.npc:PlayAnimation("Walk")
            self.waypointIndex = 1
        end,
        OnUpdate = function(self, dt)
            self:MoveToWaypoint(self.waypointIndex, dt)
            if self:ReachedWaypoint() then
                self.waypointIndex = (self.waypointIndex % #self.waypoints) + 1
            end
            if self:DistanceToPlayer() < 25 then
                self:Transition("Chase")
            end
        end,
        OnExit = function(self)
            self.waypointIndex = nil
        end,
    },
    Chase = {
        OnEnter = function(self)
            self.npc:PlayAnimation("Run")
        end,
        OnUpdate = function(self, dt)
            self:MoveTowardPlayer(dt)
            if self:DistanceToPlayer() < 5 then
                self:Transition("Attack")
            elseif self:DistanceToPlayer() > 40 then
                self:Transition("Patrol")
            end
        end,
        OnExit = function(self)
            -- Stop running
        end,
    },
    Attack = {
        OnEnter = function(self)
            self.npc:PlayAnimation("Attack")
            self.attackCooldown = 0
        end,
        OnUpdate = function(self, dt)
            self.attackCooldown = self.attackCooldown + dt
            if self.attackCooldown >= 1.0 then
                self:DealDamageToPlayer(10)
                self.attackCooldown = 0
            end
            if self:DistanceToPlayer() > 8 then
                self:Transition("Chase")
            end
        end,
        OnExit = function(self)
            self.attackCooldown = nil
        end,
    },
    Dead = {
        OnEnter = function(self)
            self.npc:PlayAnimation("Death")
            self.respawnTimer = 5
        end,
        OnUpdate = function(self, dt)
            self.respawnTimer = self.respawnTimer - dt
            if self.respawnTimer <= 0 then
                self:Respawn()
                self:Transition("Idle")
            end
        end,
        OnExit = function(self)
            self.npc.Transparency = 0
        end,
    },
}

-- Transition table (currentState, event) -> nextState
local Transitions = {
    Idle    = { PlayerNear = "Chase",  TimerExpired = "Patrol", Died = "Dead" },
    Patrol  = { PlayerNear = "Chase",  Died = "Dead" },
    Chase   = { PlayerClose = "Attack", PlayerFar = "Patrol", Died = "Dead" },
    Attack  = { PlayerFar = "Chase",   Died = "Dead" },
    Dead    = { Respawned = "Idle" },
}

function NPC.new(model)
    local self = setmetatable({}, NPC)
    self.npc = model
    self.currentState = "Idle"
    self.waypoints = {}
    States.Idle.OnEnter(self)
    return self
end

function NPC:Transition(newState)
    if self.currentState == newState then return end
    -- Exit current state
    States[self.currentState].OnExit(self)
    -- Switch state
    self.currentState = newState
    -- Enter new state
    States[newState].OnEnter(self)
end

function NPC:Update(dt)
    States[self.currentState].OnUpdate(self, dt)
end

-- Event-driven transition (alternative to condition checks)
function NPC:HandleEvent(event)
    local stateTransitions = Transitions[self.currentState]
    if stateTransitions and stateTransitions[event] then
        self:Transition(stateTransitions[event])
    end
end

return NPC`,
    codeExplanation:
      "This FSM has five states (Idle, Patrol, Chase, Attack, Dead) each with OnEnter/OnUpdate/OnExit phases. The Transition function ensures proper cleanup (OnExit) before setup (OnEnter). Two approaches are shown: condition-based transitions in OnUpdate (checking distance to player) and event-driven transitions via HandleEvent using a transition table. The transition table makes the FSM's behavior explicit and easy to modify -- adding a new transition is just one table entry.",
    keyConcepts: [
      "States are discrete modes with Enter/Update/Exit phases",
      "Transitions connect states based on events or conditions",
      "Transition tables make behavior explicit and modifiable",
      "Always handle OnEnter and OnExit for reliable setup/teardown",
      "Hierarchical FSMs reduce transition count with super-states",
      "State explosion is the main pitfall -- consider HFSMs or Behavior Trees",
    ],
    whenToUse:
      "Use FSMs for AI with clear, discrete behavioral states: NPCs, enemies, bosses, menu screens, tutorial flow, animation controllers. FSMs are the simplest pattern that still provides structured behavior switching. Avoid FSMs when behavior is continuous (use behavior trees or utility AI) or when the number of states grows beyond ~10 (use HFSMs or behavior trees to manage complexity).",
    steps: [
      "Define your states and what each one does",
      "Add Enter/Update/Exit phases to each state",
      "Define transitions between states",
      "Implement the Transition function with proper cleanup",
      "Add event-driven transitions via a transition table",
    ],
  },
  {
    id: "actor-model",
    title: "Actor Model (Parallel Lua)",
    shortDescription: "Run isolated logic in parallel with message passing",
    colorPalette: "cyan",
    iconName: "LuCpu",
    difficulty: "Advanced",
    beginnerExplanation:
      "The Actor Model is a way to run multiple pieces of code at the SAME TIME without them interfering with each other. Imagine a kitchen with multiple chefs. Each chef (actor) works on their own dish independently. They do not share the same cutting board or stove -- they have their own. If Chef A needs something from Chef B, they send a message: 'Hey, can you pass the salt?' Chef B reads the message when they are ready and sends the salt back. In Roblox, this is Parallel Lua: you can run different scripts on different CPU cores at the same time. Each Actor has its own memory, and they communicate by sending messages. This makes your game faster because work is spread across multiple cores instead of one core doing everything sequentially.",
    analogy:
      "Think of a post office. Each town has its own post office (actor). The post office in Town A handles all mail for Town A independently -- sorting, delivering, processing. The post office in Town B does the same for Town B. They never share the same desk or sorting machine. When Town A needs to send a package to Town B, they put it in the mail truck (message passing). Town B receives it and processes it on their own time. No town ever walks into another town's post office and starts rearranging their mail. This isolation means even if one post office is super busy, it does not slow down the others. In Roblox, each Actor is like a town's post office, and BindableEvents/RemoteEvents are the mail trucks.",
    inDepthSections: [
      {
        title: "Roblox Actors and Parallel Execution",
        content:
          "Roblox's Actor Model is built on the Instance type 'Actor', which is a special container that runs its descendant scripts in parallel. Scripts inside an Actor run in their own isolated Lua VM, separate from the main game's VM. This means they cannot directly access variables or instances outside their Actor. The main game thread and each Actor thread can run simultaneously on different CPU cores, providing true parallelism. This is fundamentally different from coroutines, which are cooperative multitasking on a single thread.",
      },
      {
        title: "Message Passing with BindableEvents",
        content:
          "Since Actors cannot share memory, they communicate through message passing. The primary mechanism is BindableEvent: an Actor fires an event with data, and another Actor (or the main thread) listens for that event and processes the data. This is asynchronous -- the sender does not wait for the receiver to process the message. Message passing enforces a clean boundary between Actors: you must explicitly define what data flows in and out, which prevents the tangled dependencies that plague shared-memory concurrency.",
      },
      {
        title: "Synchronization: Desynchronization and Resynchronization",
        content:
          "Roblox's parallel execution follows a cycle: during the serial phase, the main thread runs and can access all instances. During the parallel phase, all Actors run simultaneously but cannot access instances outside their Actor. When an Actor needs to modify something in the main game world (like a Part's CFrame), it must 'resynchronize' -- pause its parallel execution and wait for the serial phase to make the change. This is done via task.synchronize() and task.desynchronize(). Minimizing synchronization points is critical for performance.",
      },
      {
        title: "Data Isolation and Safety",
        content:
          "Each Actor's Lua VM is completely isolated: no shared tables, no shared metatables, no shared module state. This eliminates race conditions by design -- two Actors can never simultaneously modify the same variable because they literally cannot see each other's variables. The only way data crosses Actor boundaries is through explicit message passing (BindableEvents) or through the DataModel (which requires synchronization). This is the Actor Model's greatest strength: safety comes from architecture, not from locks or mutexes.",
      },
      {
        title: "Practical Patterns in Roblox",
        content:
          "Common patterns: (1) Per-NPC Actor: each NPC runs its own AI in parallel, sending position updates to the main thread. (2) Per-Region Actor: divide the world into regions, each Actor handles entities in its region. (3) Background computation Actor: one Actor handles pathfinding calculations while the main thread handles rendering. The key is identifying work that is independent and CPU-intensive, then isolating it in an Actor. Lightweight work that rarely runs is not worth the overhead of an Actor.",
      },
    ],
    codeExample: `-- === MAIN THREAD (ServerScriptService) ===

-- Create Actors for parallel NPC AI
local NPCActors = {}

for i = 1, 10 do
    local actor = Instance.new("Actor")
    actor.Name = "NPCActor_" .. i

    -- Create a script that runs INSIDE the Actor
    local script = Instance.new("Script")
    script.Name = "NPCBrain"
    script.Source = [[
        -- This code runs in its own parallel Lua VM
        local actor = script.Parent

        -- NPC state (private to this Actor)
        local position = Vector3.new(0, 0, 0)
        local health = 100
        local target = nil
        local state = "Idle"

        -- Listen for messages from the main thread
        local messageEvent = actor:FindFirstChild("MessageEvent")
        messageEvent.Event:Connect(function(data)
            if data.type == "SetTarget" then
                target = data.targetPosition
                state = "Chase"
            elseif data.type == "TakeDamage" then
                health = health - data.amount
                if health <= 0 then
                    state = "Dead"
                end
            end
        end)

        -- Main AI loop (runs in parallel!)
        while true do
            task.desynchronize() -- Enter parallel phase

            -- AI logic (no DataModel access needed)
            if state == "Idle" then
                -- Wander randomly
                position = position + Vector3.new(
                    math.random() * 2 - 1, 0, math.random() * 2 - 1
                )
            elseif state == "Chase" and target then
                -- Move toward target
                local direction = (target - position).Unit
                position = position + direction * 0.5
                if (target - position).Magnitude < 3 then
                    state = "Attack"
                end
            elseif state == "Attack" then
                -- Attack logic
                -- Send attack event back to main thread
                task.synchronize() -- Must sync to fire event
                actor:FindFirstChild("OutputEvent"):Fire({
                    type = "Attack",
                    position = position,
                })
                task.desynchronize()
            end

            task.wait(0.1)
        end
    ]]

    script.Parent = actor

    -- Communication channels
    local messageEvent = Instance.new("BindableEvent")
    messageEvent.Name = "MessageEvent"
    messageEvent.Parent = actor

    local outputEvent = Instance.new("BindableEvent")
    outputEvent.Name = "OutputEvent"
    outputEvent.Parent = actor

    -- Listen for output from this Actor
    outputEvent.Event:Connect(function(data)
        if data.type == "Attack" then
            print("NPC " .. i .. " attacks at " .. tostring(data.position))
            -- Apply damage in the main thread
        end
    end)

    actor.Parent = workspace.NPCFolder
    NPCActors[i] = actor
end

-- Send a message to NPC #3 to chase the player
NPCActors[3]:FindFirstChild("MessageEvent"):Fire({
    type = "SetTarget",
    targetPosition = Vector3.new(50, 0, 50),
})`,
    codeExplanation:
      "Each NPC gets its own Actor with its own Script. The Script runs in a parallel Lua VM with its own private state (position, health, target, state). Communication happens through BindableEvents: the main thread sends commands via MessageEvent, and the Actor sends results via OutputEvent. The task.desynchronize() / task.synchronize() calls control when the Actor runs in parallel vs. when it needs DataModel access. The AI logic (wandering, chasing) runs entirely in parallel, while firing events back requires synchronization.",
    keyConcepts: [
      "Actors run scripts in isolated parallel Lua VMs",
      "No shared memory between Actors -- communication via message passing",
      "BindableEvents are the primary communication mechanism",
      "task.desynchronize() enters parallel phase, task.synchronize() exits it",
      "Data isolation eliminates race conditions by design",
      "Use Actors for CPU-intensive independent work, not lightweight tasks",
    ],
    whenToUse:
      "Use the Actor Model when you have CPU-intensive work that can run independently: NPC AI for many NPCs, physics calculations, pathfinding, procedural generation. It is most effective when the work is truly parallel (no frequent synchronization needed). Avoid Actors for simple tasks, for code that needs frequent DataModel access, or when the communication overhead outweighs the parallelism benefit.",
    steps: [
      "Understand Roblox's serial/parallel execution cycle",
      "Create Actor instances with child Scripts",
      "Set up BindableEvents for message passing",
      "Use task.desynchronize() for parallel execution",
      "Minimize synchronization points for maximum performance",
    ],
  },
  {
    id: "observer-pattern",
    title: "Observer Pattern",
    shortDescription: "Decouple code with event-driven subscriptions",
    colorPalette: "green",
    iconName: "LuSignal",
    difficulty: "Beginner",
    beginnerExplanation:
      "The Observer Pattern is a way for one part of your code to tell other parts that something happened, WITHOUT those parts knowing about each other directly. Imagine you subscribe to a YouTube channel. When the creator uploads a video, you get a notification automatically. You do not have to check their channel every day -- they broadcast the update to all subscribers. In Roblox, this is how Events work: a Part fires Touched, and any script that connected to that event gets notified. The Observer Pattern is the same idea but for your OWN custom events. Your Health system fires a 'PlayerDied' event, and the UI, the sound system, and the respawn system all react independently. None of them need to know about each other -- they just subscribe to the event.",
    analogy:
      "Think of a school fire alarm. When there is a fire, the alarm goes off and EVERYONE in the school hears it: students evacuate, teachers check their rooms, the front office calls 911, the cafeteria stops cooking. The fire alarm does not need to know who is listening or what they will do -- it just broadcasts the signal. Each person (observer) has their own plan for what to do when they hear the alarm. If you add a new student to the school, they learn the fire drill too -- the alarm does not need to be updated. This is decoupling: the alarm and the responders are independent.",
    inDepthSections: [
      {
        title: "Subjects and Observers",
        content:
          "The Subject (also called Observable or Publisher) is the thing that generates events. It maintains a list of subscribed observers and notifies them when its state changes. The Observer (also called Subscriber or Listener) is the thing that reacts to events. It registers itself with the Subject and provides a callback function to run when the event fires. The key principle is that the Subject does not know WHAT the observers do -- it only knows THAT they exist and should be notified. This one-way dependency is what makes the pattern so flexible.",
      },
      {
        title: "Roblox Events as Built-in Observers",
        content:
          "Roblox already uses the Observer Pattern extensively: Instance.ChildAdded, Part.Touched, Player.CharacterAdded, RemoteEvent.OnClientEvent, etc. These are all Subject-Observer relationships. When you call :Connect() on an event, you are subscribing an observer. The event (subject) fires, and your callback (observer) runs. Understanding that Roblox events ARE the Observer Pattern helps you design your own custom events following the same principles.",
      },
      {
        title: "Custom Event Systems",
        content:
          "When you need events that Roblox does not provide, you build a custom event system. The simplest approach uses BindableEvents: create one, parent it to the relevant object, and have other scripts connect to it. For more flexibility, you can build a Signal class that mimics Roblox's event API (Connect, Fire, Disconnect) using a list of callbacks. This is useful when you need events that do not correspond to a physical Instance, like 'ScoreChanged' or 'WaveCompleted'.",
      },
      {
        title: "Avoiding Common Pitfalls",
        content:
          "Pitfall 1: Memory leaks. If you connect an observer and never disconnect it, the callback and everything it references stays in memory forever. Always store the connection object and call :Disconnect() when the observer should stop listening (e.g., when a player leaves or an NPC dies). Pitfall 2: Event chains. If Observer A fires an event that Observer B listens to, and Observer B fires an event that Observer A listens to, you get an infinite loop. Design your events carefully to avoid circular dependencies. Pitfall 3: Order dependency. Observers should not rely on being called in a specific order. If order matters, use a different pattern.",
      },
      {
        title: "Signal Implementation in Lua",
        content:
          "A robust Signal implementation in Lua provides Connect, Fire, Disconnect, and Wait methods. The key challenge is ensuring that disconnecting during iteration (Fire is calling callbacks, and one callback disconnects another) does not crash. A safe implementation copies the callback list before iterating or uses a deferred disconnection pattern. Many Roblox libraries provide Signal implementations, but understanding how to build one yourself is valuable for debugging and customization.",
      },
    ],
    codeExample: `-- Custom Signal (Observer Pattern) Implementation

local Signal = {}
Signal.__index = Signal

function Signal.new()
    local self = setmetatable({}, Signal)
    self.connections = {}
    self.nextId = 1
    return self
end

-- Subscribe to this signal
function Signal:Connect(callback)
    local id = self.nextId
    self.nextId = self.nextId + 1
    self.connections[id] = callback

    -- Return a connection object for cleanup
    return {
        Connected = true,
        Disconnect = function()
            self.connections[id] = nil
            this.Connected = false
        end,
    }
end

-- Fire the signal (notify all observers)
function Signal:Fire(...)
    -- Copy keys to safely handle disconnects during iteration
    local ids = {}
    for id, _ in pairs(self.connections) do
        ids[#ids + 1] = id
    end
    for _, id in ipairs(ids) do
        if self.connections[id] then
            self.connections[id](...)
        end
    end
end

-- Wait for the next fire (yields the thread)
function Signal:Wait()
    local thread = coroutine.running()
    local connection
    connection = self:Connect(function(...)
        connection:Disconnect()
        task.spawn(coroutine.resume, thread, ...)
    end)
    return coroutine.yield()
end

-- === USAGE: Game Event System ===

-- Create custom events
local PlayerDied = Signal.new()
local ScoreChanged = Signal.new()
local WaveCompleted = Signal.new()

-- UI System subscribes to ScoreChanged
ScoreChanged:Connect(function(player, newScore)
    print("UI: Updating score display for " .. player.Name)
    -- Update the scoreboard UI
end)

-- Sound System subscribes to PlayerDied
PlayerDied:Connect(function(player)
    print("Sound: Playing death sound for " .. player.Name)
    -- Play death sound effect
end)

-- Respawn System subscribes to PlayerDied
PlayerDied:Connect(function(player)
    print("Respawn: Starting respawn timer for " .. player.Name)
    task.delay(5, function()
        print("Respawn: Respawning " .. player.Name)
    end)
end)

-- Leaderboard subscribes to WaveCompleted
WaveCompleted:Connect(function(waveNumber)
    print("Leaderboard: Wave " .. waveNumber .. " completed!")
    -- Update leaderboard
end)

-- Game logic fires events (does not know who is listening)
local function OnPlayerKilled(player)
    PlayerDied:Fire(player) -- All subscribers react independently
end

local function OnScoreUpdate(player, score)
    ScoreChanged:Fire(player, score)
end

-- Clean up connections when a player leaves
game.Players.PlayerRemoving:Connect(function(player)
    -- In a real system, you would track per-player connections
    -- and disconnect them here to prevent memory leaks
end)`,
    codeExplanation:
      "The Signal class implements the Observer Pattern: Connect subscribes a callback, Fire notifies all subscribers, and Disconnect removes a subscription. The Fire method copies the connection IDs before iterating to safely handle callbacks that disconnect other callbacks during execution. The usage example shows three independent systems (UI, Sound, Respawn) all subscribing to PlayerDied without knowing about each other. The game logic just fires the event and does not care who responds. This is decoupling in action.",
    keyConcepts: [
      "Subjects fire events; Observers subscribe and react",
      "Roblox's built-in events (Touched, ChildAdded) ARE the Observer Pattern",
      "Custom Signals let you create your own event types",
      "Always disconnect connections to prevent memory leaks",
      "Avoid circular event chains that cause infinite loops",
      "Observers should not depend on notification order",
    ],
    whenToUse:
      "Use the Observer Pattern whenever one system needs to notify other systems about changes without knowing who they are: player events (death, score, level up), game state changes (wave complete, match start), UI updates (health bar, inventory change). It is the most common pattern in game development because games are inherently event-driven. Avoid it when the communication is strictly one-to-one (use a direct function call instead) or when order of execution matters.",
    steps: [
      "Understand Subjects and Observers",
      "Use Roblox's built-in events as your first observer system",
      "Build a custom Signal class for game-specific events",
      "Subscribe multiple independent systems to the same event",
      "Always disconnect connections to prevent memory leaks",
    ],
  },
  {
    id: "client-side-prediction",
    title: "Client-Side Prediction",
    shortDescription: "Predict server state locally for responsive gameplay",
    colorPalette: "yellow",
    iconName: "LuChartNetwork",
    difficulty: "Advanced",
    beginnerExplanation:
      "Client-Side Prediction is a technique that makes multiplayer games feel smooth and responsive, even when there is lag between the player and the server. When you press 'W' to move forward, your character should start moving IMMEDIATELY -- you should not have to wait for the server to say 'ok, you can move.' Client-Side Prediction means your game predicts what will happen (you move forward) and shows it right away, while also sending your input to the server. If the server agrees, great -- nothing to fix. If the server disagrees (maybe you walked into an invisible wall), the server corrects your position and your character snaps to the right spot. This correction is called 'rubber-banding' and it is the price of prediction being wrong. The goal is to predict correctly most of the time so corrections are rare.",
    analogy:
      "Imagine you are ordering food at a busy restaurant. Without prediction, you tell the waiter your order, wait 5 minutes for them to confirm, and only then do you start eating (in game terms: you press W, wait for the server to confirm, then your character moves -- this feels terrible). WITH prediction, you assume the kitchen has your order and you start setting the table and getting drinks ready. Most of the time, the food arrives as expected. But sometimes the kitchen is out of an ingredient and they tell you 'sorry, we cannot make that dish' -- you have to undo your preparations and order something else (this is the server correction / rubber-banding). The key insight: it is better to be optimistic and occasionally corrected than to always wait for confirmation.",
    inDepthSections: [
      {
        title: "The Latency Problem",
        content:
          "In online games, every action takes a round trip: client sends input to server (latency), server processes it, server sends result back to client (latency again). With 100ms ping, there is a 200ms round trip. If the client waits for the server response before showing movement, the game feels sluggish -- pressing W and seeing movement 200ms later is unacceptable. Client-Side Prediction solves this by running the same movement logic on the client as the server, so the client can show the result immediately. The server still runs the authoritative simulation and sends corrections when the client's prediction diverges.",
      },
      {
        title: "Input Handling and Simulation",
        content:
          "The client maintains a local simulation of the player's state (position, velocity, etc.). When the player presses a key, the client: (1) records the input with a sequence number, (2) applies the input to the local simulation immediately, (3) sends the input to the server. The server processes inputs in order, runs the authoritative simulation, and sends back the resulting state with the last-processed sequence number. The client compares the server's state with its own predicted state for that sequence number. If they match, the prediction was correct. If they differ, the client must correct.",
      },
      {
        title: "Server Reconciliation",
        content:
          "When the server sends a state update, the client must reconcile: (1) Rewind the local state to the server's last confirmed state (overwrite local position with server position). (2) Re-simulate all inputs that the server has not yet processed (re-apply inputs with sequence numbers greater than the server's last-processed number). This ensures the client's state reflects both the server's authority AND the client's pending inputs. Without re-simulation, the client would snap back to the server position and then appear to 'stall' until the next input is processed.",
      },
      {
        title: "Entity Interpolation",
        content:
          "Other players' positions are not predicted -- they come from the server. But server updates arrive at intervals (e.g., 20Hz), which would make other players appear to teleport between positions. Entity interpolation smooths this by always rendering other players at a point in time slightly behind the latest server state. The client buffers the last two server states and interpolates between them, creating smooth movement at the cost of a small additional delay (typically 50-100ms). This is why other players in Roblox games sometimes appear slightly behind their actual position.",
      },
      {
        title: "Roblox-Specific Considerations",
        content:
          "Roblox provides built-in client-side prediction for character movement via Humanoid and the network ownership system. When a player controls a character, the client has network ownership and can move it locally while the server validates. For custom physics objects, you can use BasePart:SetNetworkOwner() to give a specific client authority. For custom prediction (not using Humanoid), you must implement the full input-recording, simulation, and reconciliation pipeline yourself. Roblox's RemoteEvents and RemoteFunctions are the communication layer for sending inputs and receiving state updates.",
      },
    ],
    codeExample: `-- === CLIENT-SIDE PREDICTION SYSTEM ===

-- Client Script (LocalScript)
local Player = game.Players.LocalPlayer
local ReplicatedStorage = game.ReplicatedStorage
local InputEvent = ReplicatedStorage:WaitForChild("InputEvent")
local StateEvent = ReplicatedStorage:WaitForChild("StateEvent")

-- Player state
local state = {
    position = Vector3.new(0, 10, 0),
    velocity = Vector3.new(0, 0, 0),
    speed = 16,
}

-- Input recording
local inputSequence = 0
local pendingInputs = {} -- Inputs not yet confirmed by server

-- Process player input locally (PREDICTION)
local function ProcessInput(input)
    inputSequence = inputSequence + 1
    local inputRecord = {
        sequence = inputSequence,
        direction = input,
        timestamp = tick(),
    }

    -- Apply input to local simulation immediately
    ApplyMovement(input)

    -- Store for later reconciliation
    pendingInputs[#pendingInputs + 1] = inputRecord

    -- Send to server
    InputEvent:FireServer(inputRecord)
end

-- Apply movement (same logic on client AND server)
local function ApplyMovement(direction)
    state.velocity = direction * state.speed
    state.position = state.position + state.velocity * 0.016 -- ~60fps
end

-- Receive server state update (RECONCILIATION)
StateEvent.OnClientEvent:Connect(function(serverState, lastProcessedSeq)
    -- 1. Rewind to server state
    state.position = serverState.position
    state.velocity = serverState.velocity

    -- 2. Remove confirmed inputs from pending list
    local newPending = {}
    for _, input in ipairs(pendingInputs) do
        if input.sequence > lastProcessedSeq then
            newPending[#newPending + 1] = input
        end
    end
    pendingInputs = newPending

    -- 3. Re-simulate unconfirmed inputs
    for _, input in ipairs(pendingInputs) do
        ApplyMovement(input.direction)
    end
end)

-- === SERVER SCRIPT ===

-- Server Script
local serverStates = {} -- [player] = state
local lastProcessed = {} -- [player] = sequenceNumber

InputEvent.OnServerEvent:Connect(function(player, inputRecord)
    -- Validate input (anti-cheat)
    if not serverStates[player] then
        serverStates[player] = { position = Vector3.new(0, 10, 0), velocity = Vector3.zero }
    end

    -- Apply the same movement logic
    local direction = inputRecord.direction
    serverStates[player].velocity = direction * 16
    serverStates[player].position = serverStates[player].position
        + serverStates[player].velocity * 0.016

    -- Clamp to world bounds (server authority)
    serverStates[player].position = Vector3.new(
        math.clamp(serverStates[player].position.X, -100, 100),
        serverStates[player].position.Y,
        math.clamp(serverStates[player].position.Z, -100, 100)
    )

    -- Send authoritative state back
    lastProcessed[player] = inputRecord.sequence
    StateEvent:FireClient(player, serverStates[player], inputRecord.sequence)
end)

-- Handle input from UserInputService (client)
local UserInputService = game:GetService("UserInputService")
UserInputService.InputBegan:Connect(function(input)
    local direction = Vector3.zero
    if input.KeyCode == Enum.KeyCode.W then direction = Vector3.new(0, 0, -1) end
    if input.KeyCode == Enum.KeyCode.S then direction = Vector3.new(0, 0, 1) end
    if input.KeyCode == Enum.KeyCode.A then direction = Vector3.new(-1, 0, 0) end
    if input.KeyCode == Enum.KeyCode.D then direction = Vector3.new(1, 0, 0) end

    if direction.Magnitude > 0 then
        ProcessInput(direction)
    end
end)`,
    codeExplanation:
      "The client predicts movement by applying inputs locally before the server confirms them. Each input gets a sequence number and is stored in pendingInputs. The server runs the same movement logic and sends back the authoritative state with the last-processed sequence number. On receiving the server state, the client rewinds to the server's position, removes confirmed inputs, and re-simulates any unconfirmed inputs. This ensures the client stays in sync with the server while still showing responsive movement. The server's world-bound clamping demonstrates authority: if the client predicts movement outside bounds, the server corrects it.",
    keyConcepts: [
      "Client predicts by running simulation locally before server confirms",
      "Inputs are recorded with sequence numbers for reconciliation",
      "Server is authoritative: it validates and corrects client state",
      "Reconciliation: rewind to server state, re-simulate pending inputs",
      "Entity interpolation smooths other players' positions",
      "Roblox Humanoid provides built-in prediction for character movement",
    ],
    whenToUse:
      "Use Client-Side Prediction for any player-controlled movement or action that needs to feel responsive despite network latency: character movement, shooting, ability activation. It is essential for competitive or fast-paced games. Avoid it for non-player entities (use interpolation instead) and for actions where showing an incorrect prediction is worse than waiting (e.g., purchasing an item -- you do not want to predict success and then have the server say 'insufficient funds').",
    steps: [
      "Understand the latency problem and why prediction is needed",
      "Implement input recording with sequence numbers",
      "Run the same simulation on client and server",
      "Build the reconciliation pipeline (rewind + re-simulate)",
      "Add server validation and anti-cheat checks",
    ],
  },
  {
    id: "bitwise-network-compression",
    title: "Bitwise Network Compression",
    shortDescription: "Pack data into bits to minimize network traffic",
    colorPalette: "pink",
    iconName: "LuBinary",
    difficulty: "Advanced",
    beginnerExplanation:
      "Bitwise Network Compression is a technique for sending less data over the network by packing information into individual bits instead of whole numbers. A single number in Lua normally takes 64 bits (8 bytes) to send over the network. But if you only need to send a value from 0 to 15, that only needs 4 bits. By packing multiple small values into one number, you can send the same information in a fraction of the space. Think of it like packing a suitcase: instead of using one bag per pair of socks, you stuff all your socks into one bag. In Roblox, every byte you send over RemoteEvents adds latency and uses bandwidth. If you are sending the state of 100 enemies every frame, compressing each enemy's data from 20 bytes to 5 bytes means 80% less network traffic.",
    analogy:
      "Imagine you are sending a text message about a traffic light. Without compression, you write 'The light is red' -- that is 18 characters. With bitwise compression, you know a traffic light can only be red (0), yellow (1), or green (2). You only need 2 bits to represent this (2 bits can store 0, 1, 2, or 3). Now imagine you need to report 16 traffic lights. Without compression: 16 x 18 = 288 characters. With compression: 16 lights x 2 bits = 32 bits = 4 bytes = 4 characters. You just sent the same information 72 times more efficiently. That is the power of bitwise compression.",
    inDepthSections: [
      {
        title: "Bitwise Operations in Lua",
        content:
          "Lua 5.1 (used by Roblox) does not have native bitwise operators, but Roblox provides the bit32 library: bit32.band (AND), bit32.bor (OR), bit32.bxor (XOR), bit32.lshift (left shift), bit32.rshift (right shift), bit32.extract (extract bits), and bit32.replace (replace bits). AND masks specific bits, OR sets bits, XOR toggles bits, left shift multiplies by powers of 2, right shift divides by powers of 2. These six operations are all you need to pack and unpack data at the bit level.",
      },
      {
        title: "Packing Data into Bits",
        content:
          "Packing means taking multiple values and combining them into a single number. For each value, you decide how many bits it needs (0-15 needs 4 bits, 0-255 needs 8 bits, a boolean needs 1 bit). Then you shift each value to its position in the packed number and OR them together. For example, packing a 4-bit value A and an 8-bit value B into one 12-bit number: result = bit32.bor(bit32.lshift(A, 8), B). A occupies bits 8-11, B occupies bits 0-7. The total is one number that carries both values.",
      },
      {
        title: "Unpacking Data from Bits",
        content:
          "Unpacking means extracting individual values from a packed number. You use AND with a mask to isolate the bits you want, then right-shift to align them. For the example above: A = bit32.band(bit32.rshift(packed, 8), 0xF) extracts bits 8-11, and B = bit32.band(packed, 0xFF) extracts bits 0-7. The mask (0xF for 4 bits, 0xFF for 8 bits) ensures you only get the relevant bits and not noise from adjacent values.",
      },
      {
        title: "Quantization: Reducing Precision",
        content:
          "Quantization means reducing the precision of a value to fit in fewer bits. A Roblox CFrame position is 3 floats (32 bits each = 96 bits). But for an enemy position update, you might not need full float precision. If your map is 2048 studs wide, you can quantize to 0.5-stud precision: 2048 / 0.5 = 4096 values, which fits in 12 bits. Three coordinates x 12 bits = 36 bits instead of 96 bits -- a 62% reduction. The trade-off is precision: positions snap to the nearest 0.5 studs, which is usually acceptable for enemy NPCs but not for player movement.",
      },
      {
        title: "Practical Compression Ratios",
        content:
          "Common compression wins: booleans (1 bit instead of 8 bytes = 64x), enums (2-4 bits instead of strings), quantized positions (12 bits per axis instead of 32 bits = 62% reduction), quantized angles (8 bits for 0-360 degrees instead of 32 bits = 75% reduction). A typical enemy update might go from: name (string) + position (3 floats) + health (float) + state (string) = ~50 bytes to: ID (8 bits) + position (36 bits) + health (8 bits) + state (4 bits) = 56 bits = 7 bytes. That is an 86% reduction. Over 100 enemies at 60fps, this saves ~258 KB/s of bandwidth.",
      },
    ],
    codeExample: `-- === BITWISE NETWORK COMPRESSION ===

-- Helper: pack multiple values into one number
local function pack(values)
    local result = 0
    local offset = 0
    for _, entry in ipairs(values) do
        local value, bits = entry[1], entry[2]
        -- Mask to the correct number of bits
        value = bit32.band(value, bit32.lshift(1, bits) - 1)
        -- Shift to position and OR into result
        result = bit32.bor(result, bit32.lshift(value, offset))
        offset = offset + bits
    end
    return result
end

-- Helper: unpack one number into multiple values
local function unpack(packed, layout)
    local results = {}
    local offset = 0
    for _, bits in ipairs(layout) do
        local mask = bit32.lshift(1, bits) - 1
        local value = bit32.band(bit32.rshift(packed, offset), mask)
        results[#results + 1] = value
        offset = offset + bits
    end
    return unpack(results) -- Return as multiple values
end

-- === ENEMY STATE COMPRESSION ===

-- Quantize a position (0-2048 studs) to 12 bits (0.5 stud precision)
local function quantizePosition(studValue)
    return math.floor(math.clamp(studValue / 0.5, 0, 4095))
end

local function dequantizePosition(bitValue)
    return bitValue * 0.5
end

-- Quantize health (0-100) to 8 bits (0.4 precision)
local function quantizeHealth(hp)
    return math.floor(math.clamp(hp / 0.4, 0, 255))
end

local function dequantizeHealth(bitValue)
    return bitValue * 0.4
end

-- Pack enemy state: ID(8) + X(12) + Y(12) + Z(12) + HP(8) + State(4) = 56 bits
-- Lua numbers can safely hold 52-bit integers, so we split into two packets

local function packEnemyState(id, x, y, z, health, stateEnum)
    local packet1 = pack({
        {id, 8},              -- 8 bits: enemy ID (0-255)
        {quantizePosition(x), 12}, -- 12 bits: X position
        {quantizePosition(y), 12}, -- 12 bits: Y position
        {quantizePosition(z), 12}, -- 12 bits: Z position
    }) -- 44 bits total

    local packet2 = pack({
        {quantizeHealth(health), 8}, -- 8 bits: health
        {stateEnum, 4},              -- 4 bits: state (0-15)
    }) -- 12 bits total

    return packet1, packet2
end

local function unpackEnemyState(packet1, packet2)
    local id, qx, qy, qz = unpack(packet1, {8, 12, 12, 12})
    local qhp, stateEnum = unpack(packet2, {8, 4})
    return {
        id = id,
        x = dequantizePosition(qx),
        y = dequantizePosition(qy),
        z = dequantizePosition(qz),
        health = dequantizeHealth(qhp),
        state = stateEnum,
    }
end

-- === USAGE: Sending 100 enemies over network ===

-- WITHOUT compression: ~50 bytes per enemy x 100 = 5000 bytes
-- WITH compression: 2 numbers per enemy x 8 bytes x 100 = 1600 bytes
-- Savings: 68% reduction in bandwidth

local compressedEnemies = {}
for i, enemy in ipairs(allEnemies) do
    compressedEnemies[i] = {packEnemyState(
        enemy.id,
        enemy.position.X,
        enemy.position.Y,
        enemy.position.Z,
        enemy.health,
        enemy.stateEnum -- 0=Idle, 1=Patrol, 2=Chase, 3=Attack, etc.
    )}
end

-- Send compressed data via RemoteEvent
ReplicatedStorage.EnemyStateUpdate:FireServer(compressedEnemies)

-- On server: unpack and use
EnemyStateUpdate.OnServerEvent:Connect(function(player, data)
    for i, packets in ipairs(data) do
        local state = unpackEnemyState(packets[1], packets[2])
        -- Apply state to server-side enemy
    end
end)`,
    codeExplanation:
      "The pack/unpack helpers combine multiple small values into one number using bit shifting and masking. Quantization reduces float precision to fit in fewer bits (0.5-stud precision for positions, 0.4-HP precision for health). An enemy state that would normally be ~50 bytes (strings + floats) is compressed to 2 numbers (16 bytes) -- a 68% reduction. The 56-bit total is split across two packets because Lua numbers safely hold 52-bit integers. For 100 enemies at 60fps, this saves approximately 204 KB/s of bandwidth.",
    keyConcepts: [
      "bit32 library provides AND, OR, XOR, shift, extract, replace",
      "Packing: shift values to their bit positions and OR them together",
      "Unpacking: AND with a mask and right-shift to extract values",
      "Quantization reduces float precision to fit fewer bits",
      "Booleans need 1 bit, enums need 2-4 bits, positions need 8-12 bits",
      "Split packets when total bits exceed 52 (Lua number safe integer limit)",
    ],
    whenToUse:
      "Use Bitwise Network Compression when you are sending large amounts of data over RemoteEvents at high frequency: enemy positions, player states, particle data, leaderboard updates. It is most impactful when you have many entities (50+) updating every frame. Avoid it for infrequent or small messages where the compression overhead is not worth the savings, or when the data is already small (a single string or number).",
    steps: [
      "Learn bit32 operations: band, bor, lshift, rshift",
      "Determine bit width needed for each value",
      "Implement pack and unpack helper functions",
      "Quantize floats to reduce bit width",
      "Profile bandwidth savings with real data",
    ],
  },
];
