import { BrowserRouter, Routes, Route } from "react-router-dom"

import Sidebar from "./all components/sidebar"

import Dashboard from "./all page/dashboard"
import Users from "./all page/user"
import Products from "./all page/product"
import Settings from "./all page/setting"

import "./App.css"

function App() {

  return (

    <BrowserRouter>

      <div className="layout">

        <Sidebar />

        <div className="main-content">

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/users" element={<Users />} />

            <Route path="/products" element={<Products />} />

            <Route path="/settings" element={<Settings />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  )

}

export default App