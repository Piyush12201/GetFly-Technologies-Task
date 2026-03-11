const ImageUploadPreview = ({ images, onChange, onRemove, error }) => {
  const handleFileSelection = (event) => {
    const selectedFiles = Array.from(event.target.files || [])
    if (!selectedFiles.length) {
      return
    }

    onChange(selectedFiles)
    event.target.value = ''
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-slate-700" htmlFor="dpr-images">
        Site Photos (1-3)
      </label>
      <input
        id="dpr-images"
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelection}
        className="app-input block w-full file:mr-4 file:rounded-lg file:border-0 file:bg-orange-600 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-orange-700"
      />
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image) => (
          <div key={image.id} className="surface-card relative overflow-hidden rounded-xl p-1">
            <img
              src={image.previewUrl}
              alt={image.file.name}
              className="h-24 w-full rounded-lg object-cover sm:h-28"
            />
            <button
              type="button"
              onClick={() => onRemove(image.id)}
              className="absolute right-1 top-1 rounded-md bg-slate-900/80 px-2 py-1 text-xs font-medium text-white"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ImageUploadPreview
