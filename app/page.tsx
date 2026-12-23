'use client'

import { useState } from 'react'

export default function Home() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Ali', age: 20 },
    { id: 2, name: 'Madina', age: 22 },
  ])
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [editId, setEditId] = useState(null)

  function saveUser(e) {
    e.preventDefault()
    if (name.trim() === '' || age === '') return

    if (editId === null) {
      setUsers([...users, { id: Date.now(), name: name, age: Number(age) }])
    } else {
      setUsers(
        users.map((user) =>
          user.id === editId ? { ...user, name: name, age: Number(age) } : user
        )
      )
    }

    clearForm()
  }

  function deleteUser(id) {
    setUsers(users.filter((user) => user.id !== id))
    if (id === editId) clearForm()
  }

  function editUser(user) {
    setEditId(user.id)
    setName(user.name)
    setAge(String(user.age))
  }

  function clearForm() {
    setEditId(null)
    setName('')
    setAge('')
  }

  return (
    <main>
      <h1>CRUD</h1>

      <form onSubmit={saveUser}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          min="0"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button type="submit">{editId === null ? 'Add' : 'Save'}</button>
        {editId !== null && (
          <button type="button" onClick={clearForm}>Cancel</button>
        )}
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.age}</td>
              <td>
                <button onClick={() => editUser(user)}>Edit</button>
                <button onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
