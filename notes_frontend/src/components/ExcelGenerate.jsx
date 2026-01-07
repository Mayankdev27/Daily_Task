import axios from 'axios';

const ExcelGenerate = () => {
  const handleGenerateExcel = async () => {
    try {
      const response = await axios.get(
        'http://localhost:3333/notes/export-excel',
        {
          responseType: 'blob',
        }
      );

      const blob = new Blob([response.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'notes.xlsx';
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Excel download failed:', error);
      alert('Failed to download Excel');
    }
  };

  return (
    <div style={styles.container}>
      <h2>Export Notes</h2>
      <p>Download all notes in Excel format</p>
      <button style={styles.button} onClick={handleGenerateExcel}>
        Download Excel
      </button>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '100px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default ExcelGenerate;
