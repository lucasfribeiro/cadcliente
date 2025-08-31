import React, { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import { Link } from 'react-router-dom'
import { HiOutlineTrash, HiOutlinePencil } from "react-icons/hi2";

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  // Função para buscar usuários
  async function fetchUsers() {
    setLoading(true)
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false }) // mais recentes primeiro

    if (error) {
      console.error('Erro ao buscar usuários:', error)
    } else {
      setUsers(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Função para deletar usuário com confirmação
  async function deleteUser(userId, userName) {
    const confirm = window.confirm(`Deseja realmente deletar o usuário "${userName}"?`)
    if (!confirm) return

    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId)

    if (error) {
      console.error('Erro ao deletar usuário:', error)
      alert('Erro ao deletar usuário. Veja o console.')
    } else {
      alert(`Usuário "${userName}" deletado com sucesso!`)
      fetchUsers() // Atualiza a lista após exclusão
    }
  }

  //Função para atualizar usuário
  async function updateUser(userId, updatedData) {
    const { error } = await supabase
      .from('users')
      .update(updatedData)
      .eq('id', userId)

    if (error) {
      console.error('Erro ao atualizar usuário:', error)
      alert('Erro ao atualizar usuário. Veja o console.')
    } else {
      alert(`Usuário atualizado com sucesso!`)
      fetchUsers() // Atualiza a lista após atualização
    }
  }

  // Estado para controlar o usuário em edição
  const [editingUser, setEditingUser] = useState(null)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')

  // Função para iniciar edição
  function startEdit(user) {
    setEditingUser(user.id)
    setEditName(user.name)
    setEditEmail(user.email)
  }

  // Função para salvar edição
  async function saveEdit(userId) {
    await updateUser(userId, { name: editName, email: editEmail })
    setEditingUser(null)
    setEditName('')
    setEditEmail('')
  }

  return (
    <div className='w-full h-screen flex flex-col items-center justify-start bg-gray-200 p-5'>
      <div className='flex items-center justify-between w-full max-w-3xl mb-5'>
        <h1 className='text-2xl font-semibold mb-4'>Lista de Usuários</h1>
        <Link to="/" className='text-green-500 font-bold hover:underline mb-4'>Voltar</Link>
      </div>

      {loading ? (
        <p>Carregando usuários...</p>
      ) : (
        <div className='bg-white p-5 rounded-md shadow-sm w-full max-w-md'>
          {users.length === 0 ? (
            <p>Nenhum usuário cadastrado.</p>
          ) : (
            users.map(user => (
              <div key={user.id} className='mb-3 border-b border-gray-200 pb-2'>
                {editingUser === user.id ? (
                  <div className="flex flex-col gap-2">
                    <label>
                      <strong>Nome:</strong>
                      <input
                        className="border rounded px-2 py-1 ml-2"
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                      />
                    </label>
                    <label>
                      <strong>Email:</strong>
                      <input
                        className="border rounded px-2 py-1 ml-2"
                        value={editEmail}
                        onChange={e => setEditEmail(e.target.value)}
                      />
                    </label>
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => saveEdit(user.id)}
                        className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600 cursor-pointer"
                      >
                        Salvar
                      </button>
                      <button
                        onClick={() => setEditingUser(null)}
                        className="bg-gray-400 text-white px-4 py-1 rounded hover:bg-gray-500 cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p><strong>Nome:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Data de cadastro:</strong> {new Date(user.created_at).toLocaleString()}</p>
                    <div className='flex w-full justify-start mt-2 gap-2'>
                      <button
                        onClick={() => deleteUser(user.id, user.name)}
                        className='bg-red-500 flex items-center gap-2 text-white px-5 py-1 font-medium rounded-md hover:bg-red-600 cursor-pointer'
                      >
                        <HiOutlineTrash /> Deletar
                      </button>
                      <button
                        onClick={() => startEdit(user)}
                        className='bg-green-500 flex items-center gap-2 text-white px-5 py-1 font-medium rounded-md hover:bg-green-600 cursor-pointer'
                      >
                        <HiOutlinePencil /> Atualizar 
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
