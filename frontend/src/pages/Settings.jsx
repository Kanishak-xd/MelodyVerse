import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut, User as UserIcon } from 'lucide-react';

export default function Settings() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-gray-900">Settings</h1>

                {/* User Info Card */}
                <div className="bg-white rounded-xl border-2 border-neutral-200 p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-gray-900">Profile</h2>

                    <div className="space-y-6">
                        {/* Profile Picture */}
                        <div className="flex items-center justify-between py-4 border-b border-gray-300">
                            <label className="text-md font-medium text-gray-700">Profile picture</label>
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={user?.profilePicture} alt={user?.username || user?.email} />
                                <AvatarFallback className="bg-gray-200">
                                    <UserIcon className="h-6 w-6 text-gray-400" />
                                </AvatarFallback>
                            </Avatar>
                        </div>

                        {/* Email */}
                        <div className="flex items-center justify-between py-4 border-b border-gray-300">
                            <label className="text-md font-medium text-gray-700">Email</label>
                            <div className="flex items-center gap-2">
                                <span className="text-md text-gray-900">{user?.email}</span>
                            </div>
                        </div>

                        {/* Username */}
                        <div className="flex items-center justify-between py-4 border-b border-gray-300">
                            <div>
                                <label className="text-md font-medium text-gray-700">Username</label>
                                <p className="text-sm text-gray-500 mt-1">
                                    Nickname or first name, however you want to be called at MelodyVerse
                                </p>
                            </div>
                            <span className="text-md text-gray-900">{user?.username || 'Not set'}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4">
                            <Button
                                variant="outline"
                                className="flex-1 border-gray-200 hover:bg-gray-50 cursor-pointer">
                                Reset Password
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleLogout}
                                aria-label="Log out of your account"
                                className="flex-1 border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 cursor-pointer">
                                <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Theme Section */}
                <div className="bg-white rounded-xl border-2 border-gray-200 p-8">
                    <h2 className="text-2xl font-semibold mb-6 text-gray-900">Theme</h2>
                    <p className="text-gray-600 mb-6">Choose your preferred theme</p>

                    <div className="flex gap-4">
                        {/* Light Theme */}
                        <button
                            className="w-24 h-24 rounded-xl bg-white hover:border-violet-500 transition-all cursor-pointer flex items-center justify-center"
                            aria-label="Light theme">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-white border border-gray-300 rounded-lg mx-auto mb-2"></div>
                                <span className="text-xs font-medium text-gray-700">Light</span>
                            </div>
                        </button>

                        {/* Dark Theme */}
                        <button
                            className="w-24 h-24 rounded-xl bg-white hover:border-violet-500 transition-all cursor-pointer flex items-center justify-center"
                            aria-label="Dark theme">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-gray-900 rounded-lg mx-auto mb-2"></div>
                                <span className="text-xs font-medium text-gray-700">Dark</span>
                            </div>
                        </button>

                        {/* Gradient Theme */}
                        <button
                            className="w-24 h-24 rounded-xl bg-white hover:border-violet-500 transition-all cursor-pointer flex items-center justify-center"
                            aria-label="Gradient theme">
                            <div className="text-center">
                                <div className="w-12 h-12 bg-linear-to-br from-violet-500 via-purple-500 to-pink-500 rounded-lg mx-auto mb-2"></div>
                                <span className="text-xs font-medium text-gray-700">Colored</span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
