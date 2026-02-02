import { useUserContext } from "../../context/UserContext";

export default function UserProfile() {
  const { user } = useUserContext();

  if (!user) {
    return <p>Loading user data...</p>; // Handle loading state
  }

  return (
    <div style={styles.box}>
      <h2>User Profile</h2>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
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
