export default function BranchMap({ branches = [], selectedBranch }) {
  return (
    <div
      style={{
        height: "300px",
        borderRadius: "10px",
        overflow: "hidden",
        background: "#0f172a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white"
      }}
    >
      {branches.length === 0 ? (
        <p>No branch data</p>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h3>Selected Branch 📍</h3>
          <p>{selectedBranch || "Select a branch"}</p>

          {/* 🔥 Google Maps embed */}
          {selectedBranch && (
            <iframe
              title="map"
              width="100%"
              height="200"
              style={{ border: 0, borderRadius: "10px" }}
              loading="lazy"
              allowFullScreen
              src={`https://www.google.com/maps?q=${selectedBranch}&output=embed`}
            ></iframe>
          )}
        </div>
      )}
    </div>
  );
}