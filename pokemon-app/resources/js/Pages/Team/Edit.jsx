import React from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link, useForm } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

export default function TeamEdit({ teamMember }) {
    const { data, setData, put, processing, errors } = useForm({
        nickname: teamMember.nickname || '',
        notes: teamMember.notes || '',
        position: teamMember.position || 1,
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        put(`/team/${teamMember.id}`)
    }

    return (
        <AppLayout title={`Edit ${teamMember.pokemon_name}`}>
            <div className="max-w-2xl mx-auto space-y-8">
                {/* Pokemon Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card p-8"
                >
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {teamMember.pokemon_image && (
                            <img
                                src={teamMember.pokemon_image}
                                alt={teamMember.pokemon_name}
                                className="w-full h-auto"
                            />
                        )}

                        <div>
                            <h2 className="text-3xl font-bold capitalize mb-2">
                                {teamMember.pokemon_name}
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Position: <span className="font-bold text-primary-600">#{teamMember.position}</span>
                            </p>

                            {teamMember.nickname && (
                                <p className="text-lg mb-4">
                                    <span className="text-gray-600">Nickname: </span>
                                    <span className="font-bold">{teamMember.nickname}</span>
                                </p>
                            )}

                            {teamMember.notes && (
                                <p className="text-gray-700 italic">
                                    {teamMember.notes}
                                </p>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Edit Form */}
                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    onSubmit={handleSubmit}
                    className="card p-8"
                >
                    <h3 className="text-2xl font-bold mb-6">Edit Team Member</h3>

                    <div className="space-y-6">
                        {/* Nickname */}
                        <div className="form-group">
                            <label className="label">Nickname</label>
                            <input
                                type="text"
                                value={data.nickname}
                                onChange={(e) => setData('nickname', e.target.value)}
                                placeholder={teamMember.pokemon_name}
                                className="input-field"
                                maxLength={50}
                            />
                            <p className="text-gray-500 text-sm mt-1">
                                {data.nickname.length}/50 characters
                            </p>
                            {errors.nickname && (
                                <p className="text-red-600 text-sm mt-1">{errors.nickname}</p>
                            )}
                        </div>

                        {/* Notes */}
                        <div className="form-group">
                            <label className="label">Notes</label>
                            <textarea
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                placeholder="Add any notes about this Pokémon..."
                                className="input-field"
                                rows="5"
                                maxLength={500}
                            />
                            <p className="text-gray-500 text-sm mt-1">
                                {data.notes.length}/500 characters
                            </p>
                            {errors.notes && (
                                <p className="text-red-600 text-sm mt-1">{errors.notes}</p>
                            )}
                        </div>

                        {/* Position */}
                        <div className="form-group">
                            <label className="label">Team Position</label>
                            <select
                                value={data.position}
                                onChange={(e) => setData('position', parseInt(e.target.value))}
                                className="input-field"
                            >
                                {[1, 2, 3, 4, 5, 6].map((pos) => (
                                    <option key={pos} value={pos}>
                                        Position {pos}
                                    </option>
                                ))}
                            </select>
                            {errors.position && (
                                <p className="text-red-600 text-sm mt-1">{errors.position}</p>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 btn-primary"
                            >
                                {processing ? 'Saving...' : 'Save Changes'}
                            </button>
                            <Link
                                href="/team"
                                className="flex-1 btn-outline text-center py-2"
                            >
                                Cancel
                            </Link>
                        </div>
                    </div>
                </motion.form>

                {/* Help Text */}
                <div className="card p-6 bg-blue-50 border border-blue-200">
                    <h4 className="font-bold text-blue-900 mb-2">💡 Tip</h4>
                    <p className="text-blue-800 text-sm">
                        Give your Pokémon unique nicknames to personalize your team. Add notes to remember
                        their strengths, weaknesses, or special training notes!
                    </p>
                </div>
            </div>
        </AppLayout>
    )
}
