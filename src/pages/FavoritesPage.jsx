import React from 'react'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { Link } from 'react-router-dom'
const FavoritesPage = () => {

  const { favorites, remove } = useFavoritesContext()
  return (
    <div className='mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm'>
      <h1 className='text-xl font-bold'>Favorites</h1>
      <p className='mt-2 text-sm leading-relaxed text-slate-600'>즐겨찾기</p>
      <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-3">

        {favorites.map((f, i) => (
          <li key={i} 
           className="flex flex-col gap-2 rounded-xl bg-slate-50 p-4"
          >
            <div className='flex items-start justify-between font-bold'>
              {f.name}
              <button
              className='cursor-pointer' 
              onClick={() => remove(f)}>{f?  '❤' : '♡'}
              </button>
            </div>
            <div className='flex flex-col gap-0.5 p-1'>
              <p className='text-gray-600'>{f.address}</p>
              <p className='flex gap-1 text-gray-600 py-1 text-xs text-white'>
                <span className='inline-block p-1 rounded bg-gray-400 '>{f.feeType}</span>
                <span className='inline-block p-1 rounded bg-gray-400 '>{f.type}</span>
                <span className='inline-block p-1 rounded bg-gray-400'>{f.weekday}</span>
              </p>
            </div>
            <Link 
            className='block p-2 rounded-lg bg-blue-700 text-center text-xs text-white'
            to="/map" 
            state={{ selectedSpot: f }}
            >지도에서 보기</Link>
            

          </li>
        ))}
      </ul>
    </div>
  )
}

export default FavoritesPage