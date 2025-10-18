import React, { useState, useCallback } from 'react';
import { User, UserRole } from './types';
import { api } from './services/mockApi';
import LoginScreen from './components/LoginScreen';
import ResidentDashboard from './components/ResidentDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import DoormanDashboard from './components/DoormanDashboard';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [view, setView] = useState<'welcome' | 'login'>('welcome');
    const [registrationRole, setRegistrationRole] = useState<UserRole>(UserRole.RESIDENT);

    const handleLogin = useCallback(async (email: string, pass: string): Promise<{ success: boolean; message: string; needsConfirmation?: boolean; email?: string; }> => {
        setIsLoading(true);
        try {
            const result = await api.login(email, pass);
            if (result.user) {
                setCurrentUser(result.user);
                return { success: true, message: '' };
            }
            if (result.error === 'unconfirmed') {
                return { success: false, message: 'Sua conta precisa ser confirmada.', needsConfirmation: true, email: email };
            }
            return { success: false, message: 'E-mail ou senha inválidos.' };
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleRegister = useCallback(async (name: string, email: string, pass: string, role: UserRole): Promise<boolean> => {
        setIsLoading(true);
        try {
            const success = await api.register({ name, email, password: pass, role });
            return success;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleConfirmAccount = useCallback(async (email: string, code: string): Promise<boolean> => {
        setIsLoading(true);
        try {
            const confirmedUser = await api.confirmAccount(email, code);
            if (confirmedUser) {
                setCurrentUser(confirmedUser);
                return true;
            }
            return false;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleLogout = useCallback(() => {
        setCurrentUser(null);
        setView('welcome');
    }, []);

    const handleNavigateToLogin = useCallback((role: 'resident' | 'manager' | 'doorman') => {
        const roleMap = {
            resident: UserRole.RESIDENT,
            manager: UserRole.MANAGER,
            doorman: UserRole.DOORMAN,
        };
        setRegistrationRole(roleMap[role]);
        setView('login');
    }, []);

    const handleBackToWelcome = useCallback(() => {
        setView('welcome');
    }, []);


    const renderUserDashboard = () => {
        if (!currentUser) return null;

        let dashboardComponent;
        switch (currentUser.role) {
            case UserRole.RESIDENT:
                dashboardComponent = <ResidentDashboard user={currentUser} />;
                break;
            case UserRole.MANAGER:
                dashboardComponent = <ManagerDashboard user={currentUser} />;
                break;
            case UserRole.DOORMAN:
                dashboardComponent = <DoormanDashboard user={currentUser} />;
                break;
            default:
                // This case should not be reached for a logged-in user with a valid role
                return (
                    <div className="text-center p-8">
                        <h2 className="text-2xl font-bold text-red-600">Erro de Acesso</h2>
                        <p className="text-condo-text mt-2">Perfil de usuário desconhecido ou inválido.</p>
                    </div>
                );
        }
        
        return <Layout user={currentUser} onLogout={handleLogout}>{dashboardComponent}</Layout>;
    };

    const renderContent = () => {
        if (currentUser) {
            return renderUserDashboard();
        }

        switch(view) {
            case 'login':
                return (
                    <LoginScreen 
                        onLogin={handleLogin} 
                        onRegister={handleRegister}
                        onConfirmAccount={handleConfirmAccount}
                        isLoading={isLoading} 
                        registrationRole={registrationRole}
                        onBackToWelcome={handleBackToWelcome}
                    />
                );
            case 'welcome':
            default:
                 return (
                    <div className="flex items-center justify-center min-h-screen bg-condo-light p-4 sm:p-6 lg:p-8">
                        <div className="bg-white rounded-lg shadow-2xl w-full max-w-screen-2xl overflow-hidden">
                            <div 
                                className="w-full h-64 bg-cover bg-center"
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?q=80&w=2070&auto=format&fit=crop')" }}
                                role="img"
                                aria-label="Área de lazer de um condomínio com piscina e árvores ao fundo"
                            >
                            </div>
                            <div className="p-6 sm:p-8 lg:p-10">
                                <Dashboard onNavigate={handleNavigateToLogin} />
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen">
            {renderContent()}
        </div>
    );
};

export default App;