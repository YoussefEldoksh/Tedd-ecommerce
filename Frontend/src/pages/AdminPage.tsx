import { useRef, useState } from 'react';
import axios from 'axios';


function AdminPage() {
  const productIdRef = useRef<HTMLInputElement>(null);
  const shadeIdRef   = useRef<HTMLInputElement>(null);
  const altTextRef   = useRef<HTMLInputElement>(null);
  const isPrimaryRef = useRef<HTMLInputElement>(null);
  const fileRef      = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleImageUpload() {
    const productId = productIdRef.current?.value;
    const shadeId   = shadeIdRef.current?.value;
    const altText   = altTextRef.current?.value;
    const isPrimary = isPrimaryRef.current?.checked; // Assuming this is a checkbox
    const file      = fileRef.current?.files?.[0];

    if (!productId || !shadeId || !file) {
      setMessage('Product ID, Shade ID, and an image are required.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);
    formData.append('product_id', productId);
    formData.append('shade_id', shadeId);
    formData.append('alt_text', altText ?? '');
    formData.append('is_primary', isPrimary ? 'true' : 'false');

    setLoading(true);
    setMessage('');

    console.log('Uploading image with data:');
    console.log({
      productId: formData.get('product_id'),
      shadeId: formData.get('shade_id'),
      altText: formData.get('alt_text'),
      isPrimary: formData.get('is_primary'),
      file: formData.get('image')
    });

    try {
      const res = await axios.post('http://localhost:3000/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (!res.data) throw new Error('Upload failed');

      const data = await res.data;
      setMessage(`Uploaded! URL: ${data.image_url}`);
    } catch (err) {
      setMessage('Something went wrong. Check the console.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold mb-4">Admin Page</h1>
      <p className="text-lg text-gray-600">Manage products and upload images.</p>

      <div className="mt-8 flex flex-col space-y-4 w-72">
        <input ref={productIdRef} type="text" placeholder="Product ID"  className="bg-green-200 p-1" />
        <input ref={shadeIdRef}   type="text" placeholder="Shade ID"    className="bg-green-200 p-1" />
        <input ref={altTextRef}   type="text" placeholder="Alt text"    className="bg-green-200 p-1" />
        <input ref={fileRef}      type="file" className="bg-green-200 p-1" />
        <label htmlFor="is-primary" className="flex items-center space-x-2">
          <input ref={isPrimaryRef}   type="checkbox" id="is-primary"    className="bg-green-200 p-1" />
          <span>Is Primary</span>
        </label>

        <button
          onClick={handleImageUpload}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
        >
          {loading ? 'Uploading...' : 'Upload Image'}
        </button>

        {message && <p className="text-sm text-gray-700">{message}</p>}
      </div>
    </div>
  );
}

export default AdminPage;