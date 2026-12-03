import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import appSlice from './rudex/appSlice.js'
import authReducer from './rudex/authSlice.js'


export const store = configureStore({
  reducer: {
    app: appSlice,
    auth: authReducer,
  },
})
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
     <Provider store={store}>
       <App/>
     </Provider>
   </BrowserRouter>
  </StrictMode>,
)
