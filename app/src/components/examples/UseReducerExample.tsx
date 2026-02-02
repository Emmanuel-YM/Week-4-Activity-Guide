import { useReducer } from "react";

/**
 * 1. Define the possible actions for the reducer
 * - We define a union type `Action` that specifies the two possible actions:
 *   - `type: "increment"`: Represents increasing the count.
 *   - `type: "decrement"`: Represents decreasing the count.
 * - Using TypeScript ensures that only valid actions can be dispatched.
 */
type Action = { type: "increment" } | { type: "decrement" };

/**
 * 2. Define the reducer function
 * - A reducer is a pure function that takes the current state and an action,
 *   and returns a new state based on the action type.
 * - The `state` parameter represents the current value of the count.
 * - The `action` parameter determines what operation to perform on the state.
 */
function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "increment":
      // If the action type is "increment", increase the state by 1
      return state + 1;
    case "decrement":
      // If the action type is "decrement", decrease the state by 1
      return state - 1;
    default:
      // Throw an error if an unsupported action type is provided
      throw new Error("Unknown action type");
  }
}

/**
 * 3. Main component using the `useReducer` hook
 * - `useReducer` is a React hook used for managing complex state logic.
 * - It takes two arguments:
 *   - The reducer function that defines how the state changes.
 *   - The initial state (in this case, 0).
 * - It returns:
 *   - `count`: The current state (i.e., the counter value).
 *   - `dispatch`: A function to dispatch actions to the reducer.
 */
const initialState = 0; // Initial state for the counter
export default function UseReducerExample() {
  // Initialize the reducer with the `reducer` function and an initial state of 0
  const [count, dispatch] = useReducer(reducer, initialState);

  /**
   * 4. Render the UI
   * - Display the current count value.
   * - Provide two buttons to dispatch actions to the reducer:
   *   - The first button dispatches an "increment" action to increase the count.
   *   - The second button dispatches a "decrement" action to decrease the count.
   */
  return (
    <div>
      <p>Current Count: {count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>Increase</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Decrease</button>
    </div>
  );
}

