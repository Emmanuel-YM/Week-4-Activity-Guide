import { createContext, useContext } from "react";

// Create a Context
const UserContext = createContext<{ name: string }>({ name: "Guest" });

export default function UseContextExample() {
  return (
    <UserContext.Provider value={{ name: "John Doe" }}>
      <ChildComponent />
    </UserContext.Provider>
  );
}

function ChildComponent() {
  const user = useContext(UserContext);

  return <p>Hello, {user.name}!</p>;
}
