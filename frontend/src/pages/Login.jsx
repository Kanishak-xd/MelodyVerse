import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignInPage } from '@/components/sign-in';
import { useAuth } from '@/context/AuthContext';
import api from '@/utils/api';
import { validateEmail, validatePassword } from '@/utils/validation';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [error, setError] = useState('');

    const handleSignIn = async (e) => {
        e.preventDefault();
        setError('');

        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');

        // Client-side validation
        if (!validateEmail(email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (!password) {
            setError('Password is required');
            return;
        }

        try {
            const response = await api.post('/auth/login', { email, password });

            if (response.data.success) {
                login(response.data.token, response.data.user);
                navigate('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        }
    };

    const handleResetPassword = () => {
        alert('Password reset functionality coming soon!');
    };

    const handleCreateAccount = () => {
        navigate('/signup');
    };

    return (
        <div className="min-h-screen">
            {error && (
                <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-red-500/10 border border-red-500 text-red-700 dark:text-red-400 px-6 py-3 rounded-lg">
                    {error}
                </div>
            )}
            <SignInPage
                title={
                    <span className="font-light text-foreground tracking-tighter">
                        Welcome to <span className="font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">MelodyVerse</span>
                    </span>
                }
                description="Sign in to access your music library and playlists"
                heroImageSrc="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop"
                testimonials={[
                    {
                        name: 'Sarah Johnson',
                        handle: '@sarahj',
                        text: 'Best music streaming experience ever! 🎵',
                        avatarSrc: 'https://i.pravatar.cc/150?img=1'
                    },
                    {
                        name: 'Mike Chen',
                        handle: '@mikechen',
                        text: 'Love the curated playlists and recommendations!',
                        avatarSrc: 'https://i.pravatar.cc/150?img=2'
                    }
                ]}
                onSignIn={handleSignIn}
                onResetPassword={handleResetPassword}
                onCreateAccount={handleCreateAccount}
            />
        </div>
    );
}
