import React, { useEffect } from 'react'
import { fetchPhotos, fetchVideos, fetchGIF } from '../api/mediaApi'
import { setQuery, setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard';

function ResultGrid() {
  const dispatch = useDispatch();

  const { query, activeTab, results, loading, error } = useSelector((store) => store.search)

  useEffect(function () {
    const getData = async () => {
      if(!query) return
      try {
        dispatch(setLoading())
        let data = []
        if (activeTab == 'photos') {
          let response = await fetchPhotos(query)
          data = response.results.map((item) => ({
            id: item.id,
            type: 'photo',
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.full,
            url:item.links.html
          }))
        }
        if (activeTab == 'videos') {
          let response = await fetchVideos(query)
          data = response.videos.map((item) => ({
            id: item.id,
            type: 'video',
            title: item.user.name || 'video',
            thumbnail: item.image,
            src: item.video_files[0].link,
            url:item.url
          }))
        }
        if (activeTab == 'gif') {
          let response = await fetchGIF(query)
          data = response.results.map((item) => ({
            id: item.id,
            title: item.title || 'GIF',
            type: 'gif',
            thumbnail: item.media_formats.tinygif.url,
            src: item.media_formats.gif.url,
            url:item.url
          }))
        }
        dispatch(setResults(data))
      } catch (err) {
        dispatch(setError(err.message))
      }
    }
    getData()
  }, [query, activeTab,dispatch])

  if (error) return <h1>Error</h1>
  if (loading) return <h1>Loading...</h1>

  return (
    <div className='flex h-[80%] w-full justify-between flex-wrap gap-3 overflow-auto px-10'>
      {results.map((item, idx) => {
        return <div key={idx} >
            <ResultCard item={item}/>
        </div>
      })}
    </div>
  )
}

export default ResultGrid