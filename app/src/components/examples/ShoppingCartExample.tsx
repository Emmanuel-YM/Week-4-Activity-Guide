import { useReducer } from "react";
import styles from "./ShoppingCartExample.module.css";

/**
 * 1. Define the shape of the cart item and the state
 * - Each cart item includes an `id`, `name`, and `quantity`.
 * - The state is an array of cart items.
 */
interface CartItem {
  id: number;
  name: string;
  quantity: number;
}

type State = CartItem[];

/**
 * 2. Define the possible actions for the reducer
 * - Actions cover adding an item, removing an item, updating the quantity, and clearing the cart.
 */
type Action =
  | { type: "add"; payload: { id: number; name: string } }
  | { type: "remove"; payload: { id: number } }
  | { type: "updateQuantity"; payload: { id: number; quantity: number } }
  | { type: "clear" };

/**
 * 3. Reducer function to manage the cart state
 * - Handles different actions based on the `type` provided in the dispatched action.
 */
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":
      // Check if the item already exists in the cart
      const existingItem = state.find((item) => item.id === action.payload.id);
      if (existingItem) {
        // If it exists, increase the quantity
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // If it doesn't exist, add it as a new item
        return [
          ...state,
          { id: action.payload.id, name: action.payload.name, quantity: 1 },
        ];
      }

    case "remove":
      // Remove the item from the cart
      return state.filter((item) => item.id !== action.payload.id);

    case "updateQuantity":
      // Update the quantity of the specific item
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

    case "clear":
      // Clear the entire cart
      return [];

    default:
      throw new Error("Unknown action type");
  }
}

/**
 * 4. Main component using the `useReducer` hook
 * - Manages the shopping cart state and provides UI for interacting with it.
 */
export default function ShoppingCartExample() {
  // Initialize the reducer with an empty cart
  const [cart, dispatch] = useReducer(reducer, []);

  /**
   * 5. Event Handlers
   * - These handlers are defined outside the `onClick` attributes to prevent function recreation on each render.
   */
  const addItem = (id: number, name: string) => {
    dispatch({ type: "add", payload: { id, name } });
  };

  const removeItem = (id: number) => {
    dispatch({ type: "remove", payload: { id } });
  };

  const updateQuantity = (id: number, quantity: number) => {
    dispatch({ type: "updateQuantity", payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: "clear" });
  };

  return (
    <div className={styles.container}>
      <h1>Shopping Cart</h1>

      {/* Buttons to simulate adding items to the cart */}
      <button className={styles.button} onClick={() => addItem(1, "Apple")}>
        Add Apple
      </button>
      <button className={styles.button} onClick={() => addItem(2, "Banana")}>
        Add Banana
      </button>

      {/* Render the cart items */}
      <ul>
        {cart.map((item) => (
          <li key={item.id} className={styles.cartItem}>
            <span>
              {item.name} (x{item.quantity})
            </span>
            <button
              className={styles.smallButton}
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              +
            </button>
            <button
              className={styles.smallButton}
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity === 1} // Prevent quantity from going below 1
            >
              -
            </button>
            <button
              className={styles.smallButton}
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      {/* Button to clear the cart */}
      <button className={styles.clearButton} onClick={clearCart}>
        Clear Cart
      </button>
    </div>
  );
}
