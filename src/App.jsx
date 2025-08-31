import { useState } from 'react'
import { supabase } from './supabaseClient'
import { Link } from 'react-router-dom'


export default function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  async function handleCadastro(e) {
    e.preventDefault()
    setError('')
    setUser(null)

    if (!name || !email || !password) {
      setError('Preencha todos os campos.')
      return
    }

    const { data, error } = await supabase
      .from('users')
      .insert([{ name, email, password }])
      .select()
      .single()

    if (error) {
      setError(error.message)
    } else {
      setUser(data)
      setName('')
      setEmail('')
      setPassword('')
    }
  }

  return (
    <div className='w-full h-screen flex items-center justify-center flex-col bg-gray-200'>
      <div className='w-[400px] bg-white p-5 flex flex-col rounded-md shadow-sm text-gray-900'>
        <h1 className='text-2xl font-semibold mb-4'>Cadastro de Usuário</h1>
      <form onSubmit={handleCadastro}>
        <div className='flex flex-col mb-4 gap-2'>
          <label>Nome:</label>
          <input
            className='border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className='flex flex-col mb-4 gap-2'>
          <label>Email:</label>
          <input
            className='border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div className='flex flex-col mb-4 gap-2'>
          <label>Senha:</label>
          <input
            className='border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        <div className='flex flex-col justify-center items-center w-full gap-4'>
          <button type="submit" className='bg-blue-500 text-white w-full p-2 transition-all cursor-pointer rounded-md font-bold hover:bg-blue-600'>Cadastrar</button>
          <Link to="/users" className='bg-gray-200 text-gray-800 w-full p-2 text-center transition-all rounded-md font-bold hover:bg-gray-300'>Lista de usuários</Link>
        </div>
      </form>
      </div>

    </div>
  )
}