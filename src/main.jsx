import React from 'react'
import ReactDOM from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import {Provider} from 'react-redux'
import store from './ReduxToolkit/store.jsx'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
const client= new QueryClient({
  defaultOptions:{
    queries:{
      staleTime: 5 * 50 * 1000
    }
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={client}>

      <BrowserRouter>
        <App />

      </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>,
)
