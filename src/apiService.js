/**
 * Service khusus untuk semua interaksi jaringan terkait form.
 * Memisahkan logika fetch dari UI agar App.jsx tetap fokus pada tampilan.
 */
const API_ENDPOINT = 'https://jsonplaceholder.typicode.com/posts';

/**
 * Mengirim data form ke JSONPlaceholder dan mengembalikan respons JSON.
 * @param {{ name: string; email: string; message: string }} formData
 */
export async function submitForm(formData) {
  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: formData.name,
      body: `${formData.email} - ${formData.message}`,
      userId: 1,
    }),
  });

  if (!response.ok) {
    throw new Error('Gagal mengirim data ke API');
  }

  return response.json();
}

