import './bootstrap'
import '../css/app.css'
import { createRoot } from 'react-dom/client'
import Welcome from './Pages/Welcome'

// Simple app that renders the Welcome page
const container = document.getElementById('app')
if (container) {
    const root = createRoot(container)
    root.render(<Welcome />)
}
