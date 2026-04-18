import React, { useState } from "react";
import axios from "axios";

function Verify() {
  const [file, setFile] = useState(null);
  const [signature, setSignature] = useState("");
  const [result, setResult] = useState("");
  const [color, setColor] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!file || !signature) {
      alert("Upload file and paste signature");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("signature", signature);

    try {
      const res = await axios.post("http://localhost:5000/verify", formData);
      setResult(res.data.message);
      setColor(res.data.valid ? "#2e7d32" : "#c62828");
    } catch (err) {
      alert("Verification failed");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2 style={styles.heading}>✅ Verify Document</h2>

      <label style={styles.uploadBox}>
        <input
          type="file"
          hidden
          onChange={(e) => setFile(e.target.files[0])}
        />
        {file ? file.name : "Upload document to verify"}
      </label>

      <textarea
        style={styles.textarea}
        placeholder="Paste signature here..."
        onChange={(e) => setSignature(e.target.value)}
      />

      <button
        style={styles.button}
        onMouseOver={(e) => (e.target.style.background = "#a88f70")}
        onMouseOut={(e) => (e.target.style.background = "#cbb59a")}
        onClick={handleVerify}
      >
        {loading ? "Verifying..." : "Verify Signature"}
      </button>

      {result && <h3 style={{ color, marginTop: "15px" }}>{result}</h3>}
    </div>
  );
}

const styles = {
  heading: {
    color: "#5c4432",
    marginBottom: "15px",
  },

  uploadBox: {
    display: "block",
    padding: "18px",
    border: "2px dashed #c9b49c",
    borderRadius: "10px",
    textAlign: "center",
    cursor: "pointer",
    background: "#fffaf3",
    color: "#7a5c3e",
    marginBottom: "15px",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#cbb59a",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },

  textarea: {
    width: "100%",
    height: "110px",
    marginTop: "10px",
    borderRadius: "10px",
    padding: "10px",
    border: "1px solid #ddd",
  },
};

export default Verify;