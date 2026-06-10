import React from 'react'
import "./Cadastro.css"
import { useState } from 'react'

import { useNavigate } from "react-router"

import { FaSpotify } from "react-icons/fa"
import { FiSmartphone } from "react-icons/fi"
import { FcGoogle } from "react-icons/fc"
import { FaApple } from "react-icons/fa"

export default function Cadastro() {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");

    function handleAvancar() {
        navigate("/etapas");
    }

    return (
        <div className='mb-5'>
            <div className='flex justify-center items-center flex-col text-6xl text-white font-bold space-y-2 mt-15 lg:mt-24 tracking-tight'>
                <FaSpotify className='w-16' />
                <h1>Se inscreva</h1>
                <h1>e comece</h1>
                <h1>a curtir</h1>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleAvancar(); }}>
                <div className='flex flex-col items-center mt-16'>
                    <div className='w-full max-w-sm px-4'>
                        <label className='block text-left text-white text-sm font-bold py-2' htmlFor="email">Endereço de e-mail</label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            pattern=".*\.com"
                            title='Digite um email valido.'
                            placeholder='nome@dominio.com'
                            className='border border-zinc-600 focus:outline-none p-3 rounded bg-transparent w-full text-white transition placeholder:text-sm focus:placeholder-transparent'
                        />

                        <div className='mt-4'>
                            <button
                                disabled={!email.includes("@") || !email.includes(".")}
                                type="submit"
                                className='text-black font-semibold bg-green-500 w-full py-3 rounded-4xl hover:bg-green-600 transition'>
                                Avançar
                            </button>
                        </div>
                    </div>

                    <h6 className='text-white mt-3'>ou</h6>
                </div>
            </form>

            <div>
                <div className='flex justify-center items-center mt-3'>
                    <button className='flex items-center justify-between text-white font-semibold bg-transparent w-80 py-5 border border-gray-300 rounded-4xl transition hover:bg-zinc-950'>
                        <FiSmartphone size={28} className='ml-10' />
                        <span className='mr-10'>Inscrever-se com seu número</span>
                    </button>
                </div>

                <div className='flex justify-center items-center mt-2'>
                    <button className='flex items-center justify-between text-white font-semibold bg-transparent w-80 py-5 border border-gray-300 rounded-4xl transition hover:bg-zinc-950'>
                        <FcGoogle size={28} className='ml-10' />
                        <span className='mr-15'>Inscrever-se com o Google</span>
                    </button>
                </div>

                <div className='flex justify-center items-center mt-2'>
                    <button className='flex items-center justify-between text-white font-semibold bg-transparent w-80 py-5 border border-gray-300 rounded-4xl transition hover:bg-zinc-950'>
                        <FaApple size={28} className='ml-10' />
                        <span className='mr-15'>Criar conta com a Apple</span>
                    </button>
                </div>
            </div>
        </div>
    )
}