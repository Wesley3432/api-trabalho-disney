import { useState, useEffect } from 'react'
import s from './App.module.css'
import { Card } from './components/card'
import { api } from './api/api'
  
function App() {
    const [data, setData] = useState([])
    const [searchName, setSearchName] = useState("")
    const [searchPage, setSearchPage] = useState("")

useEffect(() => {
    api.get(`/?name=${searchName}&page=${searchPage}`)
        .then((response) => {
            setData(response?.data?.data || [])
        })
        .catch((error) => {
            console.error("NÃO FOI POSSÍVEL ACESSAR API", error)
        })
}, [searchName, searchPage ])
  return (
    <>
      <h1 className={s.title}>disney API</h1>
      <main>
        <div style={{display: "flex", gap: "5px", alignItems: "center", justifyContent: "center"}}>
        <input type="text" value={searchPage} onChange={(e) =>  setSearchPage(e.target.value)} placeholder='1/197' />
        <input type="text" value={searchName} onChange={(e) =>  setSearchName(e.target.value)} placeholder='procurar personagens' />
        </div>     
                    
                    <div className={s.wrapCards}>
                    {data.map((item, index) => {
                             return(
              <div key={index}>
                  <Card imageUrl={item.imageUrl} name={item.name} shortFilms={item.shortFilms} tvShows={item.tvShows} parkAttractions={item.parkAttractions} allies={item.allies} enemies={item.enemies} videoGames={item.videoGames}/>
              </div>
            )
          })}

        </div>
                        
     
     
      </main>
    </>
  )
}

export default App