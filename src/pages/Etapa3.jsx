import React from 'react'
import "./Cadastro.css"
import { useState, useEffect } from 'react'

import { useNavigate } from "react-router"

//Imports de Icons
import { FaSpotify } from "react-icons/fa"
import { MdKeyboardArrowLeft } from "react-icons/md"

export default function Etapa3() {

    const navigate = useNavigate()

    return (
        <div>
            <div className='flex justify-center items-center text-6xl text-white font-bold mt-3 lg:mt-24'>
                <FaSpotify className='w-12' />
            </div>

            <div className='flex mt-10 w-[400px] mx-auto'>
                <div className='h-[3px] bg-green-500 w-[100%]'></div>
            </div>

            <div className='flex mt-5 w-96 mx-auto items-center'>
                <MdKeyboardArrowLeft onClick={() => navigate("/proxima-etapa")} size={45} className='text-gray-500' />
                <div className='flex flex-col'>
                    <h6 className='text-gray-400 px-2'>Etapa 3 de 3</h6>
                    <h6 className='text-white font-bold px-2'>Termos e condições</h6>
                </div>
            </div>
            <form>
                <div className='flex justify-center mt-10'>
                    <div className='w-full max-w-sm px-4 space-y-3'>
                        <div className='flex gap-4 p-8 bg-zinc-800/80 rounded-lg text-white font-bold'>
                            <input
                                id='termo-um'
                                name='termo-um'
                                type="checkbox"
                                className='appearance-none w-7 h-5 border border-gray-500 rounded bg-black checked:bg-green-500 checked:border-green-500 cursor-pointer'
                            />
                            <label className='text-white text-sm' htmlFor="termo-um">Não quero receber mensagens de marketing do Spotify</label>
                        </div>

                        <div className='flex gap-4 p-8 bg-zinc-800/80 rounded-lg text-white font-bold'>
                            <input
                                id='termo-dois'
                                name='termo-dois'
                                type="checkbox"
                                className='appearance-none w-13 h-5 border border-gray-500 rounded bg-black checked:bg-green-500 checked:border-green-500 cursor-pointer'
                            />
                            <label className='text-white text-sm' htmlFor="termo-dois">Compartilhar meus dados cadastrais com os provedores de conteúdo do Spotify para fins de marketing</label>
                        </div>

                        <div className='flex gap-4 p-8 bg-zinc-800/80 rounded-lg text-white font-bold'>
                            <input
                                id='termo-tres'
                                name='termo-tres'
                                type="checkbox"
                                className='appearance-none w-13 h-5 border border-gray-500 rounded bg-black checked:bg-green-500 checked:border-green-500 cursor-pointer'
                            />
                            <div className='flex flex-col'>
                                <label className='text-white text-sm' htmlFor="termo-tres">
                                    O Spotify é um serviço personalizado. Eu concordo com os{" "}
                                    <a href="#" className='text-green-400 underline'>Termos e Condições de Uso do Spotify</a>.
                                </label>
                            </div>
                        </div>

                        <div className='flex gap-4 text-sm text-white font-semibold mt-1 '>
                            <label>Ao clicar no botão inscrever-se abaixo, você confirma que leu sobre como
                                tratamos seus dados pessoais na nossa <a href='#' className='text-green-400 underline'>Política de privacidade</a>
                            </label>
                        </div>

                        <div className='mt-8 mb-5'>
                            <button
                                type="button"
                                className='text-black font-bold bg-green-500 w-full py-3 rounded-4xl hover:bg-green-600 transition'>
                                Inscrever-se
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
