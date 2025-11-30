import React from 'react'
import { motion } from 'framer-motion'

export default function Welcome() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-900 text-white">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Hero Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            Welcome to PokéApp
                        </h1>
                        <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                            Discover, evolve, and build your ultimate Pokémon team. 
                            Explore thousands of Pokémon, track evolution chains, 
                            and manage your custom team.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => alert('Login coming soon!')}
                                className="px-6 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => alert('Sign up coming soon!')}
                                className="px-6 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition"
                            >
                                Sign Up
                            </button>
                        </div>
                    </motion.div>

                    {/* Hero Image - Floating Sprites */}
                    <motion.div className="relative h-96 md:h-full flex items-center justify-center">
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute top-0 right-0 text-8xl"
                        >
                            ⚡
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                            className="absolute bottom-10 left-10 text-8xl"
                        >
                            🔥
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}
                            className="absolute top-20 left-1/3 text-8xl"
                        >
                            💧
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-blue-800 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-12 text-center">Why Choose PokéApp?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="bg-blue-700 p-6 rounded-lg"
                        >
                            <h3 className="text-xl font-bold mb-4">🔍 Discover</h3>
                            <p className="text-blue-100">
                                Browse thousands of Pokémon with detailed stats, abilities, and type information.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-blue-700 p-6 rounded-lg"
                        >
                            <h3 className="text-xl font-bold mb-4">🔄 Evolution</h3>
                            <p className="text-blue-100">
                                Track evolution chains and understand how Pokémon grow and transform.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-blue-700 p-6 rounded-lg"
                        >
                            <h3 className="text-xl font-bold mb-4">🗺️ Regions</h3>
                            <p className="text-blue-100">
                                Explore Pokémon by region and generation. Discover region-specific creatures.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <h2 className="text-3xl font-bold mb-6">Ready to Build Your Team?</h2>
                    <button
                        onClick={() => alert('Get started coming soon!')}
                        className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition text-lg"
                    >
                        Get Started Now
                    </button>
                </motion.div>
            </section>
        </div>
    )
}
