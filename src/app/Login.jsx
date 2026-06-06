import React, { useState } from 'react'
import { Card, Button, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import './login.css'

function Login() {

    const navigate = useNavigate()

    const userArray = [
        { username: 'admin', password: 'pass@123' }
    ]

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [msg, setMsg] = useState("")
    const [shake, setShake] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        const userFind = userArray.find(
            (user) => user.username === username && user.password === password
        )
        if (userFind) {
            localStorage.setItem("isLoggedIn", "true")
            navigate('/productList')
        } else {
            setMsg('Invalid username or password')
            setShake(true)
            setTimeout(() => setShake(false), 500)
        }
    }

    return (
        <>
            <div className="main_div">
                <div className={`card-container ${shake ? "shake" : ""}`}>
                    <Card sx={{ width: '450px', bgcolor: 'white', borderRadius: '20px', padding: '2rem' }}>
                        <Typography variant="h5" sx={{ mb: 2, fontWeight: '600' }}>Login Here</Typography>

                        <form onSubmit={handleSubmit}>
                            <label htmlFor="">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder='Enter Username'
                            />
                            <label htmlFor="">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder='Enter Password'
                            />
                            <Button type='submit' sx={{ color: 'white', bgcolor: 'black', mt: 2 }}>Login</Button>
                        </form>
                        <p className='hint-text'>💡 Hint: username - <b>admin</b> | password - <b>pass@123</b></p>
                        {msg && <p className='error-text'>{msg}</p>}
                    </Card>
                </div>
            </div>
        </>
    )
}
export default Login;