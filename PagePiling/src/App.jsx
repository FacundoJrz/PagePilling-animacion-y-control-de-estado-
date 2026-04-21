import './App.css'
import PagePiling from './PagePiling'
import { useState } from 'react'
import Buttons from './buttons'
function App() {
  const [pagina, setPagina] = useState(0);
  return (
    
    <div>
      <header>
        <Buttons pagina={pagina} setPagina={setPagina} />
      </header>

      <PagePiling pagina={pagina} setPagina={setPagina}>
        
        <section className='pagina1'>Pagina 1</section>
        <section className='pagina2'>Pagina 2</section>
        <section className='pagina3'>Pagina 3</section>
        
      </PagePiling>
      
    </div>
  )
}

export default App
