import {Route, Routes} from 'react-router-dom'
import HomePage from './Pages/HomePage'

function App() {
  return (
    <div className='min-h-screen text-white w-full bg-gray-950'>
      <Routes>
        <Route path='/' element={<HomePage />} />
      </Routes>
      
    </div>
  )
}

export default App

// import React from 'react'
// import { fetchGIF, fetchPhotos, fetchVideos } from './api/mediaApi'

// function App() {

  
//   return (
//     <div className='h-screen w-full text-white bg-gray-950'>
//     <button className='bg-green-400 py-2 px-4 m-5' onClick={async() => { 
//       const data = await fetchPhotos('cat')
//       console.log(data.results);
      
//     }}>Get Photo</button>
//     <button className='bg-green-400 py-2 px-4 m-5' onClick={async() => { 
//       const data = await fetchVideos('cat')
//       console.log(data.videos);
      
//     }}>Get Videos</button>
//     <button className='bg-green-400 py-2 px-4 m-5' onClick={async() => { 
//       const data = await fetchGIF('cat')
//       console.log(data.results);
      
//     }}>Get GIF</button>
//     </div>
//   )
// }

// export default App