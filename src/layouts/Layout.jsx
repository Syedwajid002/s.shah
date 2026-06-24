import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import FloatingActions from '../components/FloatingActions.jsx'
import ScrollProgress from '../components/ScrollProgress.jsx'

export default function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <Navbar />
      <Outlet />
      <Footer />
      <FloatingActions />
    </div>
  )
}
