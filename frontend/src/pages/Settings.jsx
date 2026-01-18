import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut, User as UserIcon } from 'lucide-react';

export default function Settings() {
    const { user, logout } = useAuth();
    const { theme, setTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4" data-theme={theme} style={{
            backgroundColor: 'var(--theme-bg-primary)',
            color: 'var(--theme-text-primary)'
        }}>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8" style={{ color: 'var(--theme-text-primary)' }}>Settings</h1>

                {/* User Info Card */}
                <div className="rounded-xl border-2 p-8 mb-8" style={{
                    backgroundColor: 'var(--theme-button-bg)',
                    borderColor: ' var(--theme-border-primary)'
                }}>
                    <h2 className="text-2xl font-semibold mb-6" style={{ color: 'var(--theme-text-primary)' }}>Profile</h2>

                    <div className="space-y-6">
                        {/* Profile Picture */}
                        <div className="flex items-center justify-between py-4 border-b" style={{ borderColor: 'var(--theme-border-primary)' }}>
                            <label className="text-md font-medium" style={{ color: 'var(--theme-text-secondary)' }}>Profile picture</label>
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={user?.profilePicture} alt={user?.username || user?.email} />
                                <AvatarFallback style={{ backgroundColor: 'var(--theme-avatar-bg)' }}>
                                    <UserIcon className="h-6 w-6" style={{ color: 'var(--theme-avatar-icon)' }} />
                                </AvatarFallback>
                            </Avatar>
                        </div>

                        {/* Email */}
                        <div className="flex items-center justify-between py-4 border-b" style={{ borderColor: 'var(--theme-border-primary)' }}>
                            <label className="text-md font-medium" style={{ color: 'var(--theme-text-secondary)' }}>Email</label>
                            <div className="flex items-center gap-2">
                                <span className="text-md" style={{ color: 'var(--theme-text-primary)' }}>{user?.email}</span>
                            </div>
                        </div>

                        {/* Username */}
                        <div className="flex items-center justify-between py-4 border-b" style={{ borderColor: 'var(--theme-border-primary)' }}>
                            <div>
                                <label className="text-md font-medium" style={{ color: 'var(--theme-text-secondary)' }}>Username</label>
                                <p className="text-sm mt-1" style={{ color: 'var(--theme-text-tertiary)' }}>
                                    Nickname or first name, however you want to be called at MelodyVerse
                                </p>
                            </div>
                            <span className="text-md" style={{ color: 'var(--theme-text-primary)' }}>{user?.username || 'Not set'}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4">
                            <Button
                                variant="outline"
                                className="flex-1 cursor-pointer theme-button-hover-bg"
                                style={{
                                    backgroundColor: 'var(--theme-button-bg)',
                                    borderColor: 'var(--theme-button-border)',
                                    color: 'var(--theme-button-text)'
                                }}>
                                Reset Password
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleLogout}
                                aria-label="Log out of your account"
                                className="flex-1 cursor-pointer theme-logout-hover-bg"
                                style={{
                                    backgroundColor: 'var(--theme-button-bg)',
                                    borderColor: 'var(--theme-button-border)',
                                    color: 'var(--theme-button-text)'
                                }}>
                                <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Theme Section */}
                <div className="rounded-xl border-2 p-8" style={{
                    backgroundColor: 'var(--theme-button-bg)',
                    borderColor: 'var(--theme-border-primary)'
                }}>
                    <h2 className="text-2xl font-semibold mb-6" style={{ color: 'var(--theme-text-primary)' }}>Theme</h2>
                    <p className="mb-6" style={{ color: 'var(--theme-text-secondary)' }}>Choose your preferred theme</p>

                    <div className="flex gap-4">
                        {/* Light Theme */}
                        <button
                            onClick={() => setTheme('light')}
                            className="w-24 h-24 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                            style={{
                                backgroundColor: 'var(--theme-button-bg)'
                            }}
                            aria-label="Light theme">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-white rounded-lg mx-auto mb-2 border-2"
                                    style={{
                                        borderColor: theme === 'light' ? '#8b5cf6' : 'var(--theme-button-border)'
                                    }}>
                                </div>
                                <span className="text-xs font-medium" style={{ color: 'var(--theme-text-primary)' }}>Light</span>
                            </div>
                        </button>

                        {/* Dark Theme */}
                        <button
                            onClick={() => setTheme('dark')}
                            className="w-24 h-24 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                            style={{
                                backgroundColor: 'var(--theme-button-bg)'
                            }}
                            aria-label="Dark theme">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-black rounded-lg mx-auto mb-2 border-2"
                                    style={{
                                        borderColor: theme === 'dark' ? '#8b5cf6' : 'var(--theme-button-border)'
                                    }}>
                                </div>
                                <span className="text-xs font-medium" style={{ color: 'var(--theme-text-primary)' }}>Dark</span>
                            </div>
                        </button>

                        {/* Gradient Theme */}
                        <button
                            className="w-24 h-24 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                            style={{
                                backgroundColor: 'var(--theme-button-bg)',
                                borderColor: 'var(--theme-button-border)',
                                opacity: 0.5,
                                cursor: 'not-allowed'
                            }}
                            disabled
                            aria-label="Colour Theme 1">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-linear-to-br from-violet-500 via-purple-500 to-pink-500 rounded-lg mx-auto mb-2 border-2"
                                    style={{
                                        borderColor: theme === 'color-theme-1' ? '#8b5cf6' : 'var(--theme-button-border)'
                                    }}>
                                </div>
                                <span className="text-xs font-medium" style={{ color: 'var(--theme-text-tertiary)' }}>Colored</span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
