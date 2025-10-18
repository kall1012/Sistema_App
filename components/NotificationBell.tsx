
import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../services/mockApi';
import { Notification } from '../types';

interface NotificationBellProps {
    userId: number;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({ userId }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const fetchNotifications = useCallback(async () => {
        const notifs = await api.getNotifications(userId);
        setNotifications(notifs);
    }, [userId]);

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 5000); // Poll for new notifications
        return () => clearInterval(interval);
    }, [fetchNotifications]);

    const handleBellClick = async () => {
        setIsOpen(!isOpen);
        if (!isOpen && notifications.length > 0) {
            await api.markNotificationsAsRead(userId);
            // After a short delay to allow the user to see the notifications, they will be cleared.
            setTimeout(() => {
                setNotifications([]);
            }, 3000);
        }
    };
    
    return (
        <div className="relative">
            <button onClick={handleBellClick} className="relative p-2 rounded-full text-gray-300 hover:bg-condo-secondary hover:text-white focus:outline-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {notifications.length > 0 && (
                    <span className="absolute top-1 right-1 block h-3 w-3 rounded-full bg-red-500 border-2 border-condo-dark"></span>
                )}
            </button>
            {isOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-80 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
                    <div className="py-1">
                        <div className="px-4 py-2 text-sm text-gray-700 font-bold border-b">Notificações</div>
                        {notifications.length > 0 ? (
                            notifications.map(notif => (
                                <div key={notif.id} className="block px-4 py-3 text-sm text-gray-600 border-b hover:bg-gray-100">
                                    <p>{notif.message}</p>
                                    <p className="text-xs text-gray-400 mt-1">{notif.createdAt.toLocaleString('pt-BR')}</p>
                                </div>
                            ))
                        ) : (
                            <div className="block px-4 py-3 text-sm text-gray-500">Nenhuma nova notificação.</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
