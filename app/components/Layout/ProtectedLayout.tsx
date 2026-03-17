'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/contexts/AuthContext';

export default function ProtectedLayout({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
    const { isAuthenticated, user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) router.replace('/login');
        if (allowedRoles && user && !allowedRoles.includes(user.role)) {
            router.replace('/dashboard');
        }
    }, [isAuthenticated, user, router]);

    if (!isAuthenticated) return null;

    return (
        <div style={{ display: 'flex' }}>
            {/* SIDEBAR */}
            <aside style={{ width: 250, background: '#111827', borderRight: '1px solid rgba(255,255,255,0.1)', height: '100vh', padding: 20 }}>
                <h2 style={{ marginBottom: 5 }}>Clinic CMS</h2>
                <p style={{ color: '#aaa', fontSize: 12, marginBottom: 30 }}>Role: <strong style={{ color: '#fff' }}>{user?.role.toUpperCase()}</strong></p>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
                    {user?.role === 'Admin' && (
                        <a href="/Admin" style={{ color: '#fff', textDecoration: 'none' }}>Admin Dashboard</a>
                    )}
                    {user?.role === 'Patient' && (
                        <a href="/patient" style={{ color: '#fff', textDecoration: 'none' }}>My Dashboard</a>
                    )}
                    {user?.role === 'Receptionist' && (
                        <a href="/receptionist" style={{ color: '#fff', textDecoration: 'none' }}>Queue Management</a>
                    )}
                    {user?.role === 'Doctor' && (
                        <a href="/doctor" style={{ color: '#fff', textDecoration: 'none' }}>Doctor Dashboard</a>
                    )}
                </nav>

                <button onClick={() => { localStorage.clear(); window.location.href = '/login'; }}
                    style={{ position: 'absolute', bottom: 20, background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                    Logout
                </button>
            </aside>

            <div style={{ flex: 1, padding: 30, background: '#0a0f1e', minHeight: '100vh', overflowY: 'auto' }}>
                {children}
            </div>
        </div>
    );
}
