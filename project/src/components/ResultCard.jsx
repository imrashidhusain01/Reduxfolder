

function ResultCard({item}) {
  const addToCollection = (item) => {
    const oldData = JSON.parse(localStorage.getItem('collection')) || []

    const newData = [...oldData,item]

    localStorage.setItem('collection',JSON.stringify(newData))
  }
  return (
    <div className='w-[17vw] relative h-55 bg-white rounded-xl overflow-hidden'>
      <a target="_blank" className='h-full' href={item.url}>
      {item.type=='photo'?<img className='h-full w-full object-cover object-center' src={item.src} />:''}
      {item.type=='video'?<video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video>:''}
      {item.type=='gif'?<img className='h-full w-full object-cover object-center' src={item.src} />:''}
      </a>
      <div id='bottom' className='w-full flex gap-3 justify-between items-center py-4 px-6  text-white absolute bottom-0'>
        <h2 className='text-lg font-semibold capitalize h-14 overflow-hidden'>{item.title}</h2>
        <button 
        onClick={()=>{
          addToCollection(item)
        }} 
        className='bg-indigo-600 active:scale-95 text-white cursor-pointer rounded px-3 py-2 font-medium'>Save</button>
      </div>
    </div>
  )
}

export default ResultCard