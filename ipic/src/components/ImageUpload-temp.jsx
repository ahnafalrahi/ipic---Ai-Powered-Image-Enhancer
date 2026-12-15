import React from 'react'

const ImageUpload = () => {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl">

      <label
        htmlFor="file-input"
        className="block w-full cursor-pointer
        hover:bg-gray-100 transition duration-300
        border-2 border-dashed border-gray-300 rounded-lg text-gray-700 font-bold mb-2"
      >
        <input
        id="file-input"
        type="file"
        accept="image/*"
        className="hidden"/>
        
        Upload Image
      </label>

      <p>Click and drag to upload your image</p>

    </div>
  )
}

export default ImageUpload

