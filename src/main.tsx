import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
//import Login from './login.tsx'
import Create_event from './create_event.tsx';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div>
      <a className="scary">bear
      </a>
      </div>
    <Create_event/>
  </StrictMode>,
)
