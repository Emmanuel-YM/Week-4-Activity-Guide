import React, { createContext, useState, useEffect, ReactNode } from "react";

/**
 * 1. Define the shape of the user data
 * This ensures type safety when accessing or updating user data within the app.
 */
interface User {
  name: string;
  email: string;
  role: string;
}

/**
 * 2. Define the context type
 * The context will hold the `user` object and a function to update it (`setUser`).
 * - `user`: The current user data (or null if not loaded yet).
 * - `setUser`: A function that allows updating the user data.
 */
interface UserContextState {
  user: User | null;
  setUser: (user: User) => void;
}

/**
 * 3. Create the UserContext
 * This context provides a shared state for user information throughout the app.
 * The default value is `undefined`, which ensures we use a Provider to set the value.
 */
const UserContext = createContext<UserContextState | undefined>(undefined);

/**
 * 4. Create the UserProvider component
 * The provider wraps around components that need access to the user data.
 * - It fetches user data from a simulated API and stores it in the context.
 */
export function UserProvider({ children }: { children: ReactNode }) {
  // State to hold the current user data
  const [user, setUser] = useState<User | null>(null);

  /**
   * 5. Simulate fetching user data from an API
   * - This simulates the process of retrieving user data when the app loads.
   * - The `useEffect` hook ensures the fetch happens only once (on component mount).
   */
  useEffect(() => {
    const fetchUser = async () => {
      // Simulated API response
      const response = {
        name: "Emmanuel Annor",
        email: "john.doe@example.com",
        role: "Administrator",
      };
      setUser(response); // Update the state with the fetched data
    };

    fetchUser();
  }, []); // Empty dependency array means this runs only once when the component mounts

  /**
   * 6. Return the Provider
   * - The `value` prop shares the `user` state and `setUser` function with child components.
   * - This allows any component within the provider's tree to access or update user data.
   */
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

/**
 * 7. Create a custom hook to use the UserContext
 * - This simplifies accessing the context in child components.
 * - It throws an error if the hook is used outside the provider, ensuring proper usage.
 */
export function useUserContext() {
  const context = React.useContext(UserContext);
  if (!context) {
    throw new Error("useUserContext must be used within a UserProvider");
  }
  return context;
}
