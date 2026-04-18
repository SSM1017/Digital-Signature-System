import React, { useState } from "react";
import axios from "axios";

function Sign() {
  const [file, setFile] = useState(null);
  const [signature, setSignature] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSign = async () => {
    if (!file) return alert("Please upload a document");

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/sign", formData);
      setSignature(res.data.signature);
    } catch (err) {
      alert("Error signing document");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2 style={styles.heading}>📄 Sign Document</h2>

      <label style={styles.uploadBox}>
        <input
          type="file"
          hidden
          onChange={(e) => setFile(e.target.files[0])}
        />
        {file ? file.name : "Click to upload document"}
      </label>

      <button
        style={styles.button}
        onMouseOver={(e) => (e.target.style.background = "#b89d7c")}
        onMouseOut={(e) => (e.target.style.background = "#cbb59a")}
        onClick={handleSign}
      >
        {loading ? "Signing..." : "Generate Signature"}
      </button>

      {signature && (
        <textarea
          style={styles.textarea}
          value={signature}
          readOnly
        />
      )}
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
    marginTop: "15px",
    width: "100%",
    height: "120px",
    borderRadius: "10px",
    padding: "10px",
    border: "1px solid #ddd",
    background: "#fff",
  },
};

export default Sign;