import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ROUTES_NAMES } from './routes.constants'
import App from '../App'
import Users from '../components/users'

interface Props {}

function AppRoutes(props: Props) {
    const {} = props

    return (
        <BrowserRouter>
            <Routes>
                <Route path={ROUTES_NAMES.users} element={<Users/>} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes
