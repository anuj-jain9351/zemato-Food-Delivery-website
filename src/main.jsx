import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import UserContext from './context/UserContext.jsx'
import UserContextProvider from './context/UserContext.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/Store.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <UserContextProvider>
    <App />
    
    </UserContextProvider>
  </Provider>
)
