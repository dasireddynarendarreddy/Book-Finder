import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import SearchBar from './Search/SearchBar.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SearchBar/>
  </StrictMode>,
)
