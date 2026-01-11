import { useState } from "react";
import axios from "axios";

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setPreviewUrl(""); // Reset preview
    setUploadedFile(null);
  };

  const onUpload = async () => {
    if (!file) {
      setStatus("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("my_file", file);

    try {
      setStatus("Uploading...");
      
      const response = await axios.post(
        "http://localhost:3333/uploads", 
        formData, 
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // ✅ Backend se response
      const { fileName, file: fileData } = response.data;
      
      // ✅ Preview URL construct karo
      const fileUrl = `http://localhost:3333/uploads/${fileName}`;
      setPreviewUrl(fileUrl);
      setUploadedFile(fileData);
      
      setStatus(`✅ Success: File uploaded!`);
      setFile(null);
      
    } catch (error) {
      console.error(error);
      setStatus("❌ Upload failed.");
    }
  };

  // ✅ Check if uploaded file is image
  const isImage = uploadedFile && 
    ['image/jpeg', 'image/jpg', 'image/png'].includes(uploadedFile.mime_type);

  return (
    <div 
      className="file-upload-section" 
      style={{ 
        marginTop: '20px', 
        padding: '20px', 
        border: '2px dashed #4CAF50',
        borderRadius: '10px',
        backgroundColor: '#f9f9f9'
      }}
    >
      <h3>📁 Upload Attachment</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <input 
          type="file" 
          onChange={handleFileChange} 
          className="file-input"
          accept="image/*,.pdf"
        />
        <button 
          onClick={onUpload} 
          style={{ 
            marginLeft: '10px',
            padding: '8px 16px',
            backgroundColor: file ? '#4CAF50' : '#ccc',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: file ? 'pointer' : 'not-allowed'
          }} 
          disabled={!file}
        >
          {status.includes("Uploading") ? "⏳ Uploading..." : "📤 Upload"}
        </button>
      </div>

      {status && (
        <p style={{ 
          fontSize: '14px', 
          color: status.includes('Success') ? 'green' : status.includes('failed') ? 'red' : 'orange',
          fontWeight: 'bold'
        }}>
          {status}
        </p>
      )}

      {/* ✅ Preview Section */}
      {previewUrl && uploadedFile && (
        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #ddd'
        }}>
          <h4>📎 Uploaded File Preview:</h4>
          
          <p style={{ fontSize: '13px', color: '#555' }}>
            <strong>Filename:</strong> {uploadedFile.original_name}<br />
            <strong>Size:</strong> {(uploadedFile.size / 1024).toFixed(2)} KB<br />
            <strong>Type:</strong> {uploadedFile.mime_type}
          </p>

          {/* ✅ Image Preview */}
          {isImage ? (
            <img 
              src={previewUrl} 
              alt="Preview" 
              style={{ 
                maxWidth: '300px', 
                maxHeight: '300px',
                borderRadius: '8px',
                border: '2px solid #4CAF50',
                marginTop: '10px'
              }} 
            />
          ) : (
            <p style={{ color: '#999', fontStyle: 'italic' }}>
              (PDF preview not available - use link below to view)
            </p>
          )}

          <br />
          <a 
            href={previewUrl} 
            target="_blank" 
            rel="noreferrer"
            style={{
              display: 'inline-block',
              marginTop: '10px',
              padding: '8px 16px',
              backgroundColor: '#2196F3',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '5px',
              fontSize: '14px'
            }}
          >
            🔗 View Full File
          </a>
        </div>
      )}
    </div>
  );
}