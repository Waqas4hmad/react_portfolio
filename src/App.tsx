import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { Home, Project, Services } from './pages'


export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/:id" element={<Project />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

