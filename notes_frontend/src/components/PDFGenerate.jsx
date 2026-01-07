import React, { useState } from 'react'
import axios, { Axios } from 'axios'

const PDFGenerate = () => {
  const [loading, setLoading] = useState(false)

  const generatePDF = async () => {
    try {
      setLoading(true)

      const response = await axios.get(
        'http://localhost:3333/notes/pdf',
        { responseType: 'blob' }
      )

      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.download = 'all-notes.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()

    } catch (error) {
      console.error('PDF generation failed', error)
      alert('Failed to generate PDF')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <button
        onClick={generatePDF}
        disabled={loading}
        style={{
          ...styles.button,
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? 'Generating PDF...' : '📘 Export All Notes'}
      </button>
    </div>
  )
}



const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '20px',
  },
  button: {
    padding: '12px 26px',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: '10px',
    border: 'none',
    cursor: 'pointer',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: '#fff',
    boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease',
  },
}


export default PDFGenerate
