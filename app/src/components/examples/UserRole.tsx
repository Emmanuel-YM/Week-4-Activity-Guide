import { useUserContext } from "../../context/UserContext";

export default function UserRole() {
  const { user } = useUserContext();

  if (!user) {
    return <p>Loading user data...</p>; // Handle loading state
  }

  return (
    <div style={styles.box}>
      <h2>User Role</h2>
      <p>
        <strong>Role:</strong> {user.role}
      </p>
    </div>
  );
}

//Do not copy this form of styling, only for demo purposes
const styles = {
  box: {
    margin: "10px auto",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    width: "300px",
  },
};
