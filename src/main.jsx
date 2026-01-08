import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './to-do.css'
import Todo from './To-do.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Todo />
  </StrictMode>,
)
