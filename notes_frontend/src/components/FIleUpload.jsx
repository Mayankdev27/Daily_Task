import { useState } from "react";
import axios from "axios";

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [previewUrl, setPreviewUrl] = useState(""); // 1. New State for Preview

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const onUpload = async () => {
    if (!file) {
      setStatus("Please select a file first!");
      return;
    }

    const formData = new FormData();
    console.log(formData)
    formData.append("my_file", file);

    try {
      setStatus("Uploading...");
      const response = await axios.post("http://localhost:3333/uploads", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // 2. Backend se hum file ka naam ya full path mangwayenge
      const fileName = response.data.fileName; 
      setPreviewUrl(`http://localhost:3333/uploads/${fileName}`); // URL construct karna
      
      setStatus(`Success: ${response.data.message || "File uploaded!"}`);
      setFile(null); 
    } catch (error) {
      console.error(error);
      setStatus("Upload failed.");
    }
  };

  return (
    <div className="file-upload-section" style={{ marginTop: '20px', padding: '15px', border: '1px dashed #ccc' }}>
      <h3>📁 Upload Attachment</h3>
      
      <input type="file" onChange={handleFileChange} className="file-input" />
      <button onClick={onUpload} style={{ marginLeft: '10px' }} disabled={!file}>
        Upload File
      </button>

      {status && <p style={{ fontSize: '12px', color: status.includes('Success') ? 'green' : 'red' }}>{status}</p>}

      {previewUrl && (
        <div style={{ marginTop: '15px' }}>
          <p>Uploaded Preview:</p>
          {/* Agar image hai to img tag, varna link */}
          <img src={previewUrl} alt="Preview" style={{ maxWidth: '200px', borderRadius: '8px' }} />
          <br />
          <a href={previewUrl} target="_blank" rel="noreferrer">View Full File</a>
        </div>
      )}
    </div>
  );
}