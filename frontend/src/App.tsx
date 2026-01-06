import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

interface FileData {
  id: number;
  original_name: string;
  file_name: string;
  mime_type: string;
  size: number;
  created_at: string;
}

function App() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<FileData[]>([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const API_URL = "http://localhost:3333";

  // Fetch uploaded files from DB
  const fetchUploadedFiles = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/files`);
      setUploadedFiles(res.data.files || []);
    } catch (error) {
      console.error("Fetch files error:", error);
      showMessage("Failed to load files", "error");
    } finally {
      setLoading(false);
    }
  };

  // Load files on mount
  useEffect(() => {
    fetchUploadedFiles();
  }, []);

  // Show message with auto-hide
  const showMessage = (msg: string, type: "success" | "error" = "success") => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(""), 5000);
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const newFiles = Array.from(e.target.files);
    setSelectedFiles((prev) => [...prev, ...newFiles]);

    // Generate previews
    newFiles.forEach((file) => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviews((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      } else {
        setPreviews((prev) => [...prev, ""]);
      }
    });

    setMessage("");
  };

  // Remove file from selection
  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  // Upload files to server
  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      showMessage("Please select files first", "error");
      return;
    }

    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("my_files", file);
    });

    setUploading(true);
    setMessage("");

    try {
      const res = await axios.post(`${API_URL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      showMessage(res.data.message, "success");
      setSelectedFiles([]);
      setPreviews([]);
      fetchUploadedFiles();
    } catch (error: any) {
      console.error(error);
      showMessage(error.response?.data?.error || "Upload failed", "error");
    } finally {
      setUploading(false);
    }
  };

  // Delete file from server
  const deleteFile = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;

    try {
      await axios.delete(`${API_URL}/files/${id}`);
      showMessage("File deleted successfully", "success");
      fetchUploadedFiles();
    } catch (error) {
      console.error(error);
      showMessage("Delete failed", "error");
    }
  };

  // Format file size
  const formatSize = (bytes: number): string => {
    if (!bytes || bytes === 0) return "0 B";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  // Check if file is image (with safety)
  const isImage = (mimeType: string): boolean => {
    if (!mimeType) return false;
    return mimeType.toLowerCase().startsWith("image/");
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        {/* Header */}
        <header className="header">
          <h1 className="title">File Upload Manager</h1>
        </header>

        {/* Upload Section */}
        <section className="upload-section">
          <div className="upload-controls">
            <label className="file-input-label">
              Choose Files
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
            </label>

            <button
              onClick={handleUpload}
              disabled={uploading || selectedFiles.length === 0}
              className={`upload-btn ${
                selectedFiles.length === 0 ? "disabled" : ""
              }`}
            >
              {uploading
                ? "Uploading..."
                : `Upload ${
                    selectedFiles.length > 0 ? `(${selectedFiles.length})` : ""
                  }`}
            </button>
          </div>

          {/* Message Display */}
          {message && <div className={`message ${messageType}`}>{message}</div>}
        </section>

        {/* Selected Files Preview */}
        {selectedFiles.length > 0 && (
          <section className="files-section">
            <h2 className="section-title">
              Selected Files ({selectedFiles.length})
            </h2>
            <ul className="files-list">
              {selectedFiles.map((file, index) => (
                <li key={index} className="file-item">
                  <div className="file-info">
                    <p className="file-name" title={file.name}>
                      {file.name}
                    </p>
                    <p className="file-size">{formatSize(file.size)}</p>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="delete-btn"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Uploaded Files from DB */}
        <section className="files-section">
          <h2 className="section-title">
            Uploaded Files ({uploadedFiles.length})
          </h2>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading files...</p>
            </div>
          ) : uploadedFiles.length === 0 ? (
            <div className="empty-state">
              <p className="empty-text">No files uploaded yet</p>
            </div>
          ) : (
            <ul className="files-list">
              {uploadedFiles.map((file) => (
                <li key={file.id} className="file-item">
                  <div className="file-info">
                    <p
                      className="file-name"
                      title={file.original_name || "Unknown"}
                    >
                      {file.original_name || "Unknown File"}
                    </p>
                    <p className="file-size">{formatSize(file.size)}</p>
                  </div>
                  <button
                    onClick={() => deleteFile(file.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
