export default function RightPanel() {
  return (
    <div style={styles.container}>

      <div style={styles.card}>
        <h3>Locker Details</h3>
        <p>Type: Premium</p>
        <p>Size: Medium</p>
        <p>Branch: Chandigarh</p>
        <p>Assigned: 15 Jan 2024</p>
        <button style={styles.btn}>View Locker</button>
      </div>

      <div style={styles.card}>
        <h3>Recent Transactions</h3>
        <p style={{color:"#22c55e"}}>+12.5g Deposit</p>
        <p style={{color:"#ef4444"}}>-5.2g Withdraw</p>
        <p style={{color:"#22c55e"}}>+20g Deposit</p>
        <p style={{color:"#ef4444"}}>-10g Withdraw</p>
      </div>

    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "14px",
    color: "white"
  },

  btn: {
    marginTop: "10px",
    padding: "8px",
    background: "#3b82f6",
    border: "none",
    borderRadius: "6px",
    color: "white"
  }
};