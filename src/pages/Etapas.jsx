import React from 'react'
import "./Cadastro.css"
import { useState } from 'react'

import { useNavigate } from "react-router"

//Imports de Icons
import { FaSpotify } from "react-icons/fa"
import { AiFillEyeInvisible } from "react-icons/ai"
import { MdKeyboardArrowLeft } from "react-icons/md"
import { TbEye, TbEyeOff } from "react-icons/tb"

export default function Etapas() {

    const [mostrar, setMostrar] = useState(false)

    const navigate = useNavigate()

    const [senha, setSenha] = useState("")

    const temLetra = /[a-zA-Z]/.test(senha)
    const temNumeroOuEspecial = /[0-9#?!&]/.test(senha)
    const temDezCaracteres = senha.length >= 10

    const senhaValida = temLetra && temNumeroOuEspecial && temDezCaracteres


    return (
        <div>
            <div className='flex justify-center items-center text-6xl text-white font-bold mt-3 lg:mt-24'>
                <FaSpotify className='w-12' />
            </div>

            <div className='flex mt-10 w-[400px] mx-auto'>
                <div className='h-[3px] bg-green-500 w-[30%]'></div>
                <div className='h-[3px] bg-gray-500 w-[70%]'></div>
            </div>

            <div className='flex mt-5 w-96 mx-auto items-center'>
                <MdKeyboardArrowLeft onClick={() => navigate("/cadastro")} size={45} className='text-gray-500' />
                <div className='flex flex-col'>
                    <h6 className='text-gray-400 px-2'>Etapa 1 de 3</h6>
                    <h6 className='text-white font-bold px-2'>Crie uma senha</h6>
                </div>
            </div>


            <form onSubmit={(e) => { e.preventDefault(); navigate("/proxima-etapa"); }}>
                <div className='flex flex-col items-center mt-10'>
                    <div className='w-full max-w-sm px-4'>
                        <div className='relative'>
                            <label className='block text-left text-white text-sm font-bold py-2' htmlFor="senha">Senha</label>

                            <input
                                id="password"
                                type={mostrar ? "text" : "password"}
                                onChange={(e) => setSenha(e.target.value)}
                                required
                                className='border border-zinc-600 outline-none p-3 pr-10 rounded bg-transparent w-full text-white placeholder:text-sm focus:placeholder-transparent'
                            />

                            <button
                                type="button"
                                onClick={() => setMostrar(!mostrar)}
                                className='absolute right-3 bottom-3'
                            >
                                {mostrar ? <TbEye size={25} className='text-gray-400' /> : <TbEyeOff size={25} className='text-gray-400' />}
                            </button>
                        </div>

                        <div className='flex flex-col mt-6 text-white gap-2'>
                            <label className='font-bold text-white'>A senha deve ter pelo menos</label>
                            <div className='flex items-center gap-2'>
                                <input type="radio" checked={temLetra} readOnly className='appearance-none w-4 h-4 rounded-full border border-gray-500 checked:border-green-500 checked:bg-green-500 accent-green-500' />
                                <label>1 letra</label>
                            </div>
                            <div className='flex items-center gap-2'>
                                <input type="radio" checked={temNumeroOuEspecial} readOnly className='appearance-none w-4 h-4 rounded-full border border-gray-500 checked:border-green-500 checked:bg-green-500 accent-green-500' />
                                <label>1 número ou caractere especial (exemplo: # ? ! &)</label>
                            </div>
                            <div className='flex items-center gap-2'>
                                <input type="radio" checked={temDezCaracteres} readOnly className='appearance-none w-4 h-4 rounded-full border border-gray-500 checked:border-green-500 checked:bg-green-500 accent-green-500' />
                                <label>10 caracteres</label>
                            </div>

                            <div className='mt-10'>
                                <button
                                    disabled={!senhaValida}
                                    type="submit"
                                    className='text-black font-bold bg-green-500 w-full py-3 rounded-4xl hover:bg-green-600 transition'>
                                    Avançar
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </form>
        </div>
    )
}
