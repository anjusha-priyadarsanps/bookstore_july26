import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ShreContext from './contextAPI/ShreContext.jsx'
import RouterGuardContext from './contextAPI/RouterGuardContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId='259565713532-g8tads7n8bn2ag66ocgmnqrar8hhe5oq.apps.googleusercontent.com'>
        <ShreContext>
          <RouterGuardContext>
            <App />
          </RouterGuardContext>

        </ShreContext>
      </GoogleOAuthProvider>
    </BrowserRouter>

  </StrictMode>,
)
