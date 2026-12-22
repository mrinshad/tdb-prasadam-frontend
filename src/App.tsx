import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { CataloguePage } from './pages/CataloguePage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<CataloguePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
