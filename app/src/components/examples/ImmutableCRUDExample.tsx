import { useState } from "react";

export default function ImmutableCRUDExample() {
  // State initialized with an array of items (e.g., tasks)
  const [items, setItems] = useState<string[]>(["Task 1", "Task 2", "Task 3"]);

  // Create: Add a new item (immutably)
  const addItem = () => {
    const newItems = [...items, `Task ${items.length + 1}`]; // Creates a new array
    console.log("Adding items: ", newItems);
    setItems(newItems); // React detects the new reference and re-renders
  };

  // Read: No issues here since it's just rendering state
  const renderItems = () =>
    items.map((item, index) => (
      <li key={index}>
        {item} <button onClick={() => deleteItem(index)}>Delete</button>
        <button onClick={() => updateItem(index)}>Update</button>
      </li>
    ));

  // Update: Modify an item (immutably)
  const updateItem = (index: number) => {
    const newItems = items.map(
      (item, i) => (i === index ? `Updated ${item}` : item) // Returns a new array with updated content
    );
    console.log("Updating items: ", newItems);
    setItems(newItems); // React detects the new reference and re-renders
  };

  // Delete: Remove an item (immutably)
  const deleteItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index); // Returns a new array without the deleted item
    console.log("Deleting items: ", newItems);
    setItems(newItems); // React detects the new reference and re-renders
  };

  return (
    <div>
      <h2>Immutable CRUD Example (Correct)</h2>
      <button onClick={addItem}>Add Item</button>
      <ul>{renderItems()}</ul>
      <p style={{ color: "green" }}>
        Observe: Updates and deletions always re-render the UI because of
        immutable updates.
      </p>
    </div>
  );
}

/*
Why It Works:
1. Immutable operations (e.g., using `[...]`, `map`, `filter`) create new references for the array.
2. When `setItems` is called with the new array reference, React detects the change and re-renders the component.
3. The UI stays consistent, and state updates are predictable and efficient.
*/
