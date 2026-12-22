import type { ReactNode } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

interface AppLayoutProps {
  children: ReactNode
}

function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="app-layout">
            <Navbar />

            <main className="main-content">
                {children}
            </main>

            <Footer />
        </div>
    )
}

export default AppLayout
