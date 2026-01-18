import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignInPage } from '@/components/sign-in';
import { SuccessNotification } from '@/components/success-notification';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

import api from '@/utils/api';
import { validateEmail, validatePassword, getPasswordStrength } from '@/utils/validation';

export default function Signup() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { theme } = useTheme();

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [userEmail, setUserEmail] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [avatarFile, setAvatarFile] = useState(null);
    const [password, setPassword] = useState('');
    const [passwordStrength, setPasswordStrength] = useState('');

    const handleSignUp = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');
        const confirmPassword = formData.get('confirmPassword');
        const username = formData.get('username');
        const termsAccepted = formData.get('terms') === 'on';
        const profilePictureFile = formData.get('profilePicture');

        // Client-side validation
        if (!validateEmail(email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (!validatePassword(password)) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        if (!termsAccepted) {
            setError('You must accept the terms and conditions');
            setLoading(false);
            return;
        }

        try {
            const payload = { email, password };

            // Add optional fields if provided
            if (username && username.trim()) {
                payload.username = username.trim();
            }

            // Upload profile picture to Cloudinary if provided
            if (avatarFile) {
                try {
                    const formData = new FormData();
                    formData.append('profilePicture', avatarFile);

                    const uploadResponse = await api.post('/upload/profile-picture', formData, {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    });

                    if (uploadResponse.data.success) {
                        payload.profilePicture = uploadResponse.data.url;
                    }
                } catch (uploadError) {
                    setError('Failed to upload profile picture. Please try again.');
                    setLoading(false);
                    return;
                }
            }

            const response = await api.post('/auth/signup', payload);

            if (response.data.success) {
                // Auto-login the user
                login(response.data.user, response.data.token);

                // Navigate to homepage with welcome notification
                navigate('/', {
                    state: {
                        showWelcome: true,
                        userEmail: email
                    }
                });
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = () => {
        navigate('/login');
    };

    const handleAvatarUpload = async (file) => {
        const previewUrl = URL.createObjectURL(file);
        setAvatarUrl(previewUrl);
        setAvatarFile(file);
    };

    const handlePasswordChange = (e) => {
        const newPassword = e.target.value;
        setPassword(newPassword);
        if (newPassword) {
            setPasswordStrength(getPasswordStrength(newPassword));
        } else {
            setPasswordStrength('');
        }
    };

    return (
        <div className="min-h-screen" data-theme={theme}>
            {/* Loading Overlay */}
            {loading && (
                <div className="fixed inset-0 backdrop-blur-sm z-50 flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="rounded-2xl p-8 shadow-2xl max-w-sm mx-4 text-center border"
                        style={{
                            backgroundColor: 'var(--theme-bg-primary)',
                            borderColor: 'var(--theme-border-primary)'
                        }}>
                        <div className="mb-4">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-violet-500 border-t-transparent"></div>
                        </div>
                        <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--theme-text-primary)' }}>Creating Your Account</h3>
                        <p className="text-sm" style={{ color: 'var(--theme-text-secondary)' }}>
                            {avatarFile ? 'Uploading profile picture and setting up your account...' : 'Setting up your account...'}
                        </p>
                    </div>
                </div>
            )}

            {error && (
                <div
                    role="alert"
                    aria-live="assertive"
                    className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-red-500/10 border border-red-500 text-red-700 dark:text-red-400 px-6 py-3 rounded-lg">
                    {error}
                </div>
            )}

            <SuccessNotification
                visible={showSuccess}
                onClose={() => setShowSuccess(false)}
                email={userEmail}
            />

            <SignInPage
                isSignup={true}
                avatarUrl={avatarUrl}
                onAvatarUpload={handleAvatarUpload}
                passwordStrength={passwordStrength}
                onPasswordChange={handlePasswordChange}
                title={
                    <span className="font-light text-foreground">
                        Join <span className="font-bold text-violet-400">MelodyVerse</span>
                    </span>
                }
                description="Create your account and start your musical journey"
                onSignIn={handleSignUp}
                onCreateAccount={handleLogin}
            />
        </div>
    );
}
