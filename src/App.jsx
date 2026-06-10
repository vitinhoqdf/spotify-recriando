import React from 'react'
import "./index.css"
import { BrowserRouter, Routes, Route } from 'react-router'
import { Navigate } from "react-router"

//Importar Componentes
import NavBar from './components/Navbar'

//Importar Pages
import Cadastro from './pages/Cadastro'
import Etapas from './pages/Etapas'
import Etapa2 from './pages/Etapa2'
import Etapa3 from './pages/Etapa3'


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/cadastro" />} />
                <Route path='/cadastro' element={<Cadastro />}></Route>
                <Route path='/etapas' element={<Etapas />}></Route>
                <Route path='/proxima-etapa' element={<Etapa2 />}></Route>
                <Route path='/confirmar' element={<Etapa3 />}></Route>
            </Routes>
        </BrowserRouter>

    )
}

export default App