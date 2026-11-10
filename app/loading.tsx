export default function Loading() {
  return (
    <div
      role="status"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#ffffff",
        color: "#1a1c2c",
        fontFamily: "monospace",
      }}
    >
      LOADING...
    </div>
  );
}
