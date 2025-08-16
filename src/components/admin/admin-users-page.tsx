    // src/components/admin/admin-users-page.tsx
    import { ArrowLeft, User, Trash } from 'lucide-react';
    import React from 'react';

    interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user';
    }

    interface AdminUsersPageProps {
    users: User[];
    onViewChange: (view: string) => void;
    onDeleteUser: (id: string) => void;
    }

    export default function AdminUsersPage({ users, onViewChange, onDeleteUser }: AdminUsersPageProps) {
    return (
        <main className="container mx-auto px-4 py-12">
        <button onClick={() => onViewChange('admin')} className="flex items-center text-indigo-600 font-semibold mb-8 hover:underline">
            <ArrowLeft className="h-5 w-5 mr-2" /> Kembali ke Dashboard
        </button>
        <h2 className="text-4xl font-extrabold text-center mb-10">Pengelolaan Pengguna</h2>

        <div className="bg-white rounded-3xl shadow-xl p-8 max-w-4xl mx-auto">
            <ul className="divide-y divide-gray-200">
            {users.map(user => (
                <li key={user.id} className="py-4 flex justify-between items-center">
                <div>
                    <p className="text-lg font-bold">{user.name}</p>
                    <p className="text-gray-500">{user.email}</p>
                    <span className={`
                    mt-1 inline-block py-1 px-2 rounded-full text-xs font-semibold
                    ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}
                    `}>
                    {user.role}
                    </span>
                </div>
                {user.role !== 'admin' && (
                    <button
                    onClick={() => onDeleteUser(user.id)}
                    className="p-2 text-red-600 hover:text-red-800 transition-colors duration-300"
                    >
                    <Trash className="h-5 w-5" />
                    </button>
                )}
                </li>
            ))}
            </ul>
        </div>
        </main>
    );
    }
