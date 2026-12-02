import { useEffect, useState } from 'react';

/** Test görseli seçici + küçük önizleme (nesne URL'si bileşen kalkınca serbest bırakılır) */
export default function FilePicker({ id, file, onChange }) {
  const [preview, setPreview] = useState(null);
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return (
    <div>
      <input
        id={id}
        type="file"
        aria-label="Test görüntüsü seç (JPG ya da PNG)"
        accept="image/*"
        className="form-control"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />
      {preview && (
        <img
          src={preview}
          alt="Seçilen görsel"
          className="annotated-img mt-2"
          style={{ maxHeight: 200, objectFit: 'contain' }}
        />
      )}
    </div>
  );
}
