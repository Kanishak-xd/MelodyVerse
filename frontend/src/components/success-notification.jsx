"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTheme } from "@/context/ThemeContext";


export function SuccessNotification({ visible, onClose, email }) {
    const { theme } = useTheme();

    useEffect(() => {
        if (visible) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000); // Auto-close after 5 seconds
            return () => clearTimeout(timer);
        }
    }, [visible, onClose]);

    if (!visible) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5 w-full max-w-md px-4">
            <Card
                data-theme={theme}
                className="w-full shadow-2xl rounded-2xl border-2 transition-colors duration-300"
                style={{
                    backgroundColor: 'var(--theme-bg-primary)',
                    borderColor: 'var(--theme-border-primary)'
                }}>
                <CardContent className="p-5">
                    <div className="flex flex-col space-y-3">
                        <div className="flex items-center space-x-3">
                            <span className="text-2xl"></span>
                            <h2 className="font-semibold text-lg" style={{ color: 'var(--theme-text-primary)' }}>Account Created Successfully!</h2>
                        </div>
                        <p className="text-sm pl-2" style={{ color: 'var(--theme-text-secondary)' }}>
                            A welcome email has been sent to <span className="font-medium" style={{ color: 'var(--theme-text-primary)' }}>{email}</span>
                        </p>
                        <div className="flex justify-end pt-2">
                            <Button
                                size="sm"
                                onClick={onClose}
                                aria-label="Close notification"
                                style={{
                                    backgroundColor: 'var(--theme-button-bg)',
                                    color: 'var(--theme-button-text)',
                                    borderColor: 'var(--theme-button-border)'
                                }}
                                className="rounded-lg px-6 py-2 cursor-pointer border theme-button-hover-bg">
                                Got it!
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
