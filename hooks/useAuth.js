import { useState, useEffect } from 'react'

export function useAuth() {
    const [users, setUsers] = useState([])
    const [currentUser, setCurrentUser] = useState(null)

    useEffect(() => {
        loadUsersFromStorage()
    }, [])

    const loadUsersFromStorage = () => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('bankAppUsers')
            let loadedUsers = []

            if (stored) {
                try {
                    loadedUsers = JSON.parse(stored)
                } catch (e) {
                    loadedUsers = []
                }
            }

            // Add admin user if not exists
            if (!loadedUsers.find(u => u.email === 'admin@bank.ci')) {
                loadedUsers.push({
                    name: 'Administrateur',
                    email: 'admin@bank.ci',
                    password: 'admin123'
                })
                localStorage.setItem('bankAppUsers', JSON.stringify(loadedUsers))
            }

            setUsers(loadedUsers)
        }
    }

    const saveUsersToStorage = (usersList) => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('bankAppUsers', JSON.stringify(usersList))
        }
    }

    const login = (email, password) => {
        if (!email || !password) {
            alert('Veuillez remplir tous les champs')
            return false
        }

        const user = users.find(u => u.email === email && u.password === password)
        if (!user) {
            alert('Identifiants incorrects')
            return false
        }

        setCurrentUser(user)
        return true
    }

    const logout = () => {
        setCurrentUser(null)
    }

    const register = (name, email, password) => {
        if (!name || !email || !password) {
            alert('Veuillez remplir tous les champs')
            return false
        }

        if (users.find(u => u.email === email)) {
            alert('Un compte avec cet email existe déjà')
            return false
        }

        const newUser = { name, email, password }
        const updatedUsers = [...users, newUser]
        setUsers(updatedUsers)
        saveUsersToStorage(updatedUsers)
        alert('Compte créé avec succès!')
        return true
    }

    const isAdmin = () => {
        return currentUser && (
            currentUser.email === 'admin@bank.ci' ||
            currentUser.name.toLowerCase().includes('admin')
        )
    }

    return {
        user: currentUser,
        login,
        logout,
        register,
        isAdmin
    }
}