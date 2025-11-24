import React, { useState } from 'react';
import './App.css';

/**
 * Komponen utama aplikasi dengan tema glassmorphism.
 * - Menyediakan form input
 * - Mengirim data ke API dummy
 * - Menampilkan hasil respons di card transparan
 */
function App() {
  // State untuk menangkap nilai setiap field form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // State untuk menyimpan hasil response API
  const [apiResponse, setApiResponse] = useState(null);
  // State indikator loading saat request berjalan
  const [isLoading, setIsLoading] = useState(false);
  // State pesan error saat request gagal
  const [error, setError] = useState(null);

  /**
   * Handler untuk setiap perubahan input / textarea.
   */
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Submit form:
   * - Kirim data ke JSONPlaceholder (API dummy)
   * - Tampilkan hasil respons ID/title/body di card glassmorphism
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setApiResponse(null);
    setIsLoading(true);

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: formData.name,
            body: `${formData.email} - ${formData.message}`,
            userId: 1,
          }),
        },
      );

      if (!response.ok) {
        throw new Error('Gagal mengirim data ke API');
      }

      const data = await response.json();
      setApiResponse(data);

      // Reset form setelah submit berhasil
      setFormData({
        name: '',
        email: '',
        message: '',
      });
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat mengirim data');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Container utama berada di atas background gelembung blur (lihat index.css)
    <div className="app-container">
      {/* Card utama dengan efek glassmorphism (lihat App.css) */}
      <div className="container">
        <header className="header">
          <h1>Form Input dengan API Dummy</h1>
          <p>Isi form lalu kirim untuk melihat respons dari API</p>
        </header>

        {/* Form Input dengan elemen-elemen bergaya kaca */}
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="name">Nama:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Masukkan nama Anda"
              required
              className="input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Masukkan email Anda"
              required
              className="input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Pesan:</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Masukkan pesan Anda"
              required
              rows="4"
              className="textarea"
            />
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={isLoading}
          >
            {isLoading ? 'Mengirim...' : 'Kirim ke API'}
          </button>
        </form>

        {/* Tampilkan error dengan kartu kaca */}
        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Tampilkan respons API dalam card bergaya glass */}
        {apiResponse && (
          <div className="response-container">
            <h2>Hasil dari API:</h2>
            {/* Card respons transparan untuk menonjolkan data */}
            <div className="response-card">
              <div className="response-item">
                <strong>ID:</strong> {apiResponse.id}
              </div>
              <div className="response-item">
                <strong>User ID:</strong> {apiResponse.userId}
              </div>
              <div className="response-item">
                <strong>Title (Nama):</strong> {apiResponse.title}
              </div>
              <div className="response-item">
                <strong>Body (Email &amp; Pesan):</strong> {apiResponse.body}
              </div>
              <div className="response-item">
                <strong>Timestamp:</strong>{' '}
                {new Date().toLocaleString('id-ID')}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

