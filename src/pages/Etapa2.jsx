import React from 'react'
import "./Cadastro.css"
import { useState, useEffect } from 'react'

import { useNavigate } from "react-router"

//Imports de Icons
import { FaSpotify } from "react-icons/fa"
import { MdKeyboardArrowLeft } from "react-icons/md"



function SelectCustom({ value, onChange, options, placeholder, className }) {
    const [aberto, setAberto] = useState(false)

    return (
        <div className={`relative ${className}`}>
            <div
                onClick={() => setAberto(!aberto)}
                className={`border border-zinc-600 p-3 rounded cursor-pointer flex justify-between items-center ${value ? 'text-white' : 'text-zinc-600'}`}
            >
                {value || placeholder} <MdKeyboardArrowLeft size={25} className='rotate-[-90deg]' />
            </div>

            {aberto && (
                <div className='select-lista absolute top-full left-0 w-full bg-zinc-900 border border-zinc-600 rounded mt-1 max-h-48 overflow-y-auto z-10'>
                    {options.map(op => (
                        <div
                            key={op}
                            onClick={() => { onChange(op); setAberto(false) }}
                            className='p-3 hover:bg-zinc-700 cursor-pointer text-white'
                        >
                            {op}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

function OpcoesGenero({ genero, setGenero, outroTexto, setOutroTexto }) {
    return (
        <div className='flex flex-col gap-2'>
            {["Homem", "Mulher", "Outro"].map(op => (
                <div key={op} className='flex items-center gap-2'>
                    <input
                        type="radio"
                        name="genero"
                        value={op}
                        checked={genero === op}
                        onChange={(e) => setGenero(e.target.value)}
                        className='appearance-none w-4 h-4 rounded-full border border-gray-500 checked:border-green-500 checked:bg-green-500'
                    />
                    <label className='text-white'>{op}</label>
                </div>
            ))}

            {genero === "Outro" && (
                <input
                    type="text"
                    placeholder="Como você se identifica?"
                    value={outroTexto}
                    onChange={(e) => setOutroTexto(e.target.value)}
                    className='border border-zinc-600 outline-none p-3 pr-35 rounded bg-transparent w-full text-white placeholder:text-gray-400 mt-2'
                />
            )}
        </div>
    )
}

export default function Etapa2() {

    const navigate = useNavigate()

    const maxDias = {
        "Janeiro": 31, "Fevereiro": 28, "Março": 31, "Abril": 30, "Maio": 31, "Junho": 30,
        "Julho": 31, "Agosto": 31, "Setembro": 30, "Outubro": 31, "Novembro": 30, "Dezembro": 31
    }

    const [dia, setDia] = useState("")
    const [mes, setMes] = useState("")
    const [ano, setAno] = useState("")

    const [genero, setGenero] = useState("")
    const [outroTexto, setOutroTexto] = useState("")

    useEffect(() => {
        setDia("")
    }, [mes])

    console.log("mes:", mes, "maxDias:", maxDias[mes])


    return (
        <div>
            <div className='flex justify-center items-center text-6xl text-white font-bold mt-3 lg:mt-24'>
                <FaSpotify className='w-12' />
            </div>

            <div className='flex mt-10 w-[400px] mx-auto'>
                <div className='h-[3px] bg-green-500 w-[70%]'></div>
                <div className='h-[3px] bg-gray-500 w-[30%]'></div>
            </div>

            <div className='flex mt-5 w-96 mx-auto items-center'>
                <MdKeyboardArrowLeft onClick={() => { navigate("/etapas") }} size={45} className='text-gray-500' />
                <div className='flex flex-col'>
                    <h6 className='text-gray-400 px-2'>Etapa 2 de 3</h6>
                    <h6 className='text-white font-bold px-2'>Fale de você</h6>
                </div>
            </div>

            <form onSubmit={(e) => {
                e.preventDefault()
                if (!dia || !mes || !ano || !genero) return
                navigate("/confirmar")
            }}>
                <div className='flex flex-col items-center mt-10'>
                    <div className='w-full max-w-sm px-4'>
                        <label className='block text-left text-white text-sm font-bold pb-[0px]' htmlFor='Nome'>Nome</label>
                        <label className='block text-left text-gray-400 text-sm font-[400] pb-[4px]' htmlFor='Nome'>Este nome aparecerá no seu perfil</label>

                        <input
                            id="Nome"
                            type="text"
                            required
                            className='border border-zinc-600 focus:outline-none p-3 rounded bg-transparent w-full text-white transition placeholder:text-sm focus:placeholder-transparent'
                        />
                    </div>

                    <div className='    w-full max-w-sm px-4 mt-10'>
                        <label className='block text-left text-white text-sm font-bold pb-[0px]' htmlFor='Nome'>Data de nascimento</label>
                        <label className='block text-left text-gray-400 text-sm font-[400]' htmlFor='Nome'>Por que precisamos da sua data de nascimento?</label>
                        <label className='block text-left text-gray-400 text-sm font-[500] pb-[4px] underline' htmlFor='Nome'>Saiba mais.</label>

                        <div className='flex gap-2 mt-1'>
                            <SelectCustom
                                value={dia}
                                onChange={setDia}
                                placeholder="Dia"
                                required
                                options={Array.from({ length: maxDias[mes] || 31 }, (_, i) => i + 1)}
                            />

                            <SelectCustom
                                value={mes}
                                onChange={setMes}
                                placeholder="Mês"
                                required
                                options={["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]}
                                className='flex-1'
                            />

                            <SelectCustom
                                value={ano}
                                onChange={setAno}
                                placeholder="Ano"
                                required
                                options={Array.from({ length: 2016 - 1926 + 1 }, (_, i) => 2016 - i)}
                            />
                        </div>
                    </div>

                    <div className='w-full max-w-sm px-4 mt-10'>
                        <label className='block text-left text-white text-sm font-bold pb-[0px]'>Gênero</label>
                        <label className='block text-left text-gray-400 text-sm font-[400]'>Usamos seu gênero para ajudar a personalizar nossas recomendações de conteúdo e anúncios pra você.</label>

                        <div className='mt-3 text-white space-y-3'>

                            <OpcoesGenero
                                genero={genero}
                                setGenero={setGenero}
                                outroTexto={outroTexto}
                                setOutroTexto={setOutroTexto}
                                required
                            />

                        </div>
                        <div className='mt-5 mb-5'>
                            <button
                                type="submit"
                                className='text-black font-bold bg-green-500 w-full py-3 rounded-4xl hover:bg-green-600 transition'>
                                Avançar
                            </button>
                        </div>
                    </div>
                </div>
            </form>

        </div>
    )
}
