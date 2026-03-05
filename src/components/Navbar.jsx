const Navbar = () => {
  return (
    <nav
      style={{
        width: "100%",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "fixed",
        top: 0,
        background: "white",
        zIndex: 100,
      }}
    >
      <h2 style={{ fontWeight: 700 }}>CollectEdge</h2>

      <div style={{ display: "flex", gap: "30px" }}>
        <a href="#">Product</a>
        <a href="#">Solutions</a>
        <a href="#">Pricing</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;