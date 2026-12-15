
import Home from './components/Home'
import ImageUpload from './components/ImageUpload-temp'

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 bg-gray-200 text-center">

      <h1 className="text-2xl font-bold text-gray-800 mb-4">
        AI Image Enhancer
      </h1>

      <p>Powered by AI</p>

      <Home />

      <ImageUpload />

      <p className="text-lg text-gray-500 mt-4">
        Upload your image and let our AI enhance it for you!
      </p>

    </div>
  )
}

export default App
