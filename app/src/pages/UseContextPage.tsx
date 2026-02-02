import UserProfile from "../components/examples/UserProfile";
import UserRole from "../components/examples/UserRole";

export default function UseContextPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>useContext Example</h1>
      <UserProfile />
      <UserRole />
    </div>
  );
}
