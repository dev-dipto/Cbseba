import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import Container from '../components/ui/Container.jsx'

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-ivory">
      <Header />
      <main className="flex-1">
        <Container className="py-6">
          <Outlet />
        </Container>
      </main>
      <Footer />
    </div>
  )
}
