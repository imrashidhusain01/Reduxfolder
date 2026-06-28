import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

function Tabs() {

  const tabs = ['photos','videos','gif']

  const dispatch = useDispatch()

  const activeTab = useSelector((state)=>state.search.activeTab)



  return (
    <div className='flex gap-5 p-10'>
        {tabs.map(function(elem,idx){
            return <button key={idx} 
            onClick={() => {
              dispatch(setActiveTabs(elem))
            }}
            className={`${(activeTab==elem?'bg-blue-600':'bg-gray-600')} transition cursor-pointer  active:scale-95  px-5 py-2 rounded uppercase`}>{elem}</button>
        })}
    </div>
  )
}

export default Tabs