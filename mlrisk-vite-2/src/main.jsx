import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import Front from './component/front.jsx'
import Configuration from './component/configuration.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Front/> */}
    {/* <Configuration/> */}
    {/* <Configuration/> */}
    <Configuration/>
  </StrictMode>,
)
