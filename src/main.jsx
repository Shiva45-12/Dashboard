import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Users from './components/Users'
import App from './App.jsx'
// import UserForm from './components/UserForm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <UserForm/> */}
{/* <Users/> */}
  </StrictMode>,
)
