import React, { useState } from 'react';
import Header from './components/Header';
import { Plus, UploadCloud } from 'lucide-react';

const AddHouse = () => {
  const [houseName, setHouseName] = useState<string>('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newFiles = Array.from(files);
    
    const imageFiles = newFiles.filter(file => file.type.startsWith('image/'));
    if (imageFiles.length !== newFiles.length) {
      setError('Lütfen sadece resim dosyaları yükleyin (.jpg, .png, .gif vb.).');
    } else {
      setError(null);
    }
    
    const updatedFiles = [...selectedFiles, ...imageFiles];
    setSelectedFiles(updatedFiles);

    const newPreviewUrls = imageFiles.map(file => URL.createObjectURL(file));
    setPreviewUrls(prevUrls => [...prevUrls, ...newPreviewUrls]);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!houseName || selectedFiles.length === 0) {
      alert('Lütfen tüm alanları doldurun.');
      return;
    }

    const formData = new FormData();
    formData.append('name', houseName);
    
    selectedFiles.forEach(file => {
      formData.append('images', file);
    });

    console.log('Sunucuya gönderilecek veri:');
    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }
    
    alert('Ev başarıyla eklendi!');
  };
  
  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-purple-900/30 via-transparent to-cyan-900/50 bg-gray-950'>
      <Header />
      
      <main className="flex flex-col items-center justify-start p-4 md:p-8 mt-50">
        <div className="w-full max-w-3xl p-8 bg-gray-800/50 backdrop-blur-md rounded-lg shadow-2xl border border-purple-500/30 ">
          
          <h1 className="text-4xl font-bold text-center mb-6 text-purple-300">
            Yeni Ev Ekle
          </h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="house-name" className="block text-sm font-medium text-gray-300 mb-1">Ev Adı</label>
              <input 
                type="text" 
                id="house-name"
                value={houseName}
                onChange={(e) => setHouseName(e.target.value)}
                className="block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Örn: V'nin Apartmanı"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Fotoğraflar</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-400">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-purple-400 hover:text-purple-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-800 focus-within:ring-purple-500">
                      <span>Dosyaları yükle</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple onChange={handleFileChange} accept="image/*" />
                    </label>
                    <p className="pl-1">veya sürükleyip bırak</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF - en fazla 10MB</p>
                </div>
              </div>
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>

            {previewUrls.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-300">Önizleme:</h3>
                <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {previewUrls.map((url, index) => (
                    <img key={index} src={url} alt={`Önizleme ${index + 1}`} className="w-full h-24 object-cover rounded-md" />
                  ))}
                </div>
              </div>
            )}
            
            <button 
              type="submit" 
              className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-lg text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500"
            >
              <Plus size={20} />
              Evi Sisteme Ekle
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddHouse;