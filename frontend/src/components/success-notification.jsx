"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function SuccessNotification({ visible, onClose, email }) {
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
                className="w-full shadow-2xl rounded-2xl border-2 border-gray-200 bg-white">
                <CardContent className="p-5">
                    <div className="flex flex-col space-y-3">
                        <div className="flex items-center space-x-3">
                            <span className="text-2xl"></span>
                            <h2 className="font-semibold text-lg text-gray-900">Account Created Successfully!</h2>
                        </div>
                        <p className="text-sm text-gray-600 pl-2">
                            A welcome email has been sent to <span className="font-medium text-gray-900">{email}</span>
                        </p>
                        <div className="flex justify-end pt-2">
                            <Button
                                size="sm"
                                onClick={onClose}
                                aria-label="Close notification"
                                className={cn("rounded-lg px-6 py-2 text-white", "bg-neutral-800 hover:bg-neutral-700 cursor-pointer")}>
                                Got it!
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
