import { motion } from "framer-motion";

export default function LockerCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        marginTop: "20px",
        padding: "20px",
        borderRadius: "15px",
        background: "rgba(15,23,42,0.6)",
        backdropFilter: "blur(12px)",
        display: "flex",
        gap: "20px",
        alignItems: "center",
      }}
    >
      <img
        src="https://images.unsplash.com/photo-1610375461246-83df859d849d"
        alt="gold"
        style={{ width: "120px", borderRadius: "10px" }}
      />

      <div>
        <h3>Locker ID: GL-1023</h3>
        <p>Total Gold Stored</p>
        <h2 style={{ color: "gold" }}>250g</h2>
      </div>
    </motion.div>
  );
}