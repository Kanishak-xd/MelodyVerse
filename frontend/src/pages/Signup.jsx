import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignInPage } from '@/components/sign-in';
import api from '@/utils/api';
import { validateEmail, validatePassword, getPasswordStrength } from '@/utils/validation';

export default function Signup() {
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSignUp = async (e) => {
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

        if (!validatePassword(password)) {
            setError('Password must be at least 6 characters with 1 uppercase, 1 lowercase, and 1 number');
            return;
        }

        try {
            const response = await api.post('/auth/signup', { email, password });

            if (response.data.success) {
                alert('Account created successfully! Please log in.');
                navigate('/login');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed. Please try again.');
        }
    };

    const handleGoogleSignIn = () => {
        alert('Google Sign-In coming soon!');
    };

    const handleLogin = () => {
        navigate('/login');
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
                        Join <span className="font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">MelodyVerse</span>
                    </span>
                }
                description="Create your account and start your musical journey"
                heroImageSrc="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop"
                testimonials={[
                    {
                        name: 'Alex Rivera',
                        handle: '@alexr',
                        text: 'Discovered so many amazing artists here! 🎸',
                        avatarSrc: 'https://i.pravatar.cc/150?img=3'
                    },
                    {
                        name: 'Emma Davis',
                        handle: '@emmad',
                        text: 'The perfect soundtrack for every moment.',
                        avatarSrc: 'https://i.pravatar.cc/150?img=4'
                    }
                ]}
                onSignIn={handleSignUp}
                onGoogleSignIn={handleGoogleSignIn}
                onCreateAccount={handleLogin}
            />
        </div>
    );
}
