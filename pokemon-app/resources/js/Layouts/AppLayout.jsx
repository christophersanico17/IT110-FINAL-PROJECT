import React from 'react'
import { Link } from '@inertiajs/inertia-react'

export default function AppLayout({ children, title }) {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation */}
            <nav className="bg-white shadow-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link href="/" className="text-2xl font-bold text-primary-600">
                            PokéApp
                        </Link>
                        
                        <div className="hidden md:flex space-x-8">
                            <Link href="/discover" className="text-gray-700 hover:text-primary-600 transition">
                                Discover
                            </Link>
                            <Link href="/evolution" className="text-gray-700 hover:text-primary-600 transition">
                                Evolution
                            </Link>
                            <Link href="/regions" className="text-gray-700 hover:text-primary-600 transition">
                                Regions
                            </Link>
                            <Link href="/team" className="text-gray-700 hover:text-primary-600 transition">
                                My Team
                            </Link>
                        </div>

                        <div>
                            <a href="/logout" className="btn-primary text-sm">
                                Logout
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {title && <h1 className="text-4xl font-bold mb-8 text-gray-900">{title}</h1>}
                {children}
            </main>
        </div>
    )
}
