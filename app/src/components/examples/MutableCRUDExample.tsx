import { useState } from "react";

export default function MutableCRUDExample() {
  // State initialized with an array of items (e.g., tasks)
  const [items, setItems] = useState<string[]>(["Task 1", "Task 2", "Task 3"]);

  // Create: Add a new item (mutably)
  const addItem = () => {
    items.push(`Task ${items.length + 1}`); // Mutates the array directly
    console.log("Adding items: ", items);
    // const newItem = [...items]; // Creates a new reference
    setItems(items); // Sets the same reference, React won’t detect changes
  };

  // Read: No issues here since it's just rendering state
  const renderItems = () =>
    items.map((item, index) => (
      <li key={index}>
        {item} <button onClick={() => deleteItem(index)}>Delete</button>
        <button onClick={() => updateItem(index)}>Update</button>
      </li>
    ));

  // Update: Modify an item (mutably)
  const updateItem = (index: number) => {
    items[index] = `Updated ${items[index]}`; // Mutates the array directly
    console.log("Updating items: ", items);
    setItems(items); // Sets the same reference, React won’t detect changes
  };

  // Delete: Remove an item (mutably)
  const deleteItem = (index: number) => {
    items.splice(index, 1); // Mutates the array directly
    console.log("Deleting items: ", items);
    setItems(items); // Sets the same reference, React won’t detect changes
  };

  return (
    <div>
      <h2>Mutable CRUD Example (Buggy)</h2>
      <button onClick={addItem}>Add Item</button>
      <ul>{renderItems()}</ul>
      <p style={{ color: "red" }}>
        Observe: Updates and deletions may not re-render the UI due to direct
        mutations.
      </p>
    </div>
  );
}

/*
Why It Breaks:
1. Direct mutations (e.g., `push`, modifying `items[index]`, `splice`) do not create a new reference for the array.
2. React uses shallow comparison to detect state changes. If the reference hasn’t changed, React assumes there’s no need to re-render.
3. The UI becomes inconsistent because React doesn’t detect the changes to the underlying data.
*/
