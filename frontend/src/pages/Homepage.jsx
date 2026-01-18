import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SuccessNotification } from '@/components/success-notification';
import { useTheme } from '@/context/ThemeContext';

const Homepage = () => {
    const location = useLocation();
    const { theme } = useTheme();
    const [showWelcome, setShowWelcome] = useState(false);
    const [userEmail, setUserEmail] = useState('');

    useEffect(() => {
        if (location.state?.showWelcome) {
            setShowWelcome(true);
            setUserEmail(location.state.userEmail);
            // Clear the state so notification doesn't show on refresh
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    return (
        <div
            className="min-h-screen flex items-center justify-center"
            style={{ backgroundColor: 'var(--theme-bg-primary)' }}>
            <SuccessNotification
                visible={showWelcome}
                onClose={() => setShowWelcome(false)}
                email={userEmail}
            />

            <div className="text-center">
                <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--theme-text-primary)' }}>Welcome to MelodyVerse</h1>
                <p className="text-xl" style={{ color: 'var(--theme-text-secondary)' }}>
                    Your music streaming journey starts here
                </p>
            </div>
        </div>
    );
};

export default Homepage;
