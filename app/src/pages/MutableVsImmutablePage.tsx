import MutableCRUDExample from "../components/examples/MutableCRUDExample";
import ImmutableCRUDExample from "../components/examples/ImmutableCRUDExample";

export default function MutableVsImmutablePage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Mutable vs Immutable</h1>
      <p>
        Below are examples of how mutable and immutable data affect React
        rendering:
      </p>
      <MutableCRUDExample />
      <ImmutableCRUDExample />
    </div>
  );
}
