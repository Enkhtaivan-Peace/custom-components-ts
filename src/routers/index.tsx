import React from 'react'
import { useRoutes } from 'react-router-dom'
import { InsitePage, ProfilePage, ReportPage } from 'pages/_index'
const MainRouters = () => {
    const routes = [
        {
            path: '/profile',
            element: (<ProfilePage />),
        },
        {
            path: '/report',
            element: (<ReportPage />),
        },
        {
            path: '/',
            element: (<InsitePage />),
        }
    ]
    const mainRouters = useRoutes(routes)
    return (
        <>{mainRouters}</>
    )
}

export default MainRouters
