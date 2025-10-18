import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

interface DashboardProps {
    onNavigate: (view: 'resident' | 'manager' | 'doorman') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
    const iconStyles = "h-12 w-12 mx-auto mb-4 text-condo-primary";

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-5xl font-bold text-condo-dark">Bem-vindo(a) ao CondoApp</h1>
                <p className="mt-2 text-xl text-condo-text">Selecione um painel para gerenciar suas atividades.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                <Card className="text-center transform hover:scale-105 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className={iconStyles} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <h2 className="text-3xl font-bold text-condo-dark mb-2">Painel do Síndico</h2>
                    <p className="text-condo-text text-lg mb-6 min-h-[70px]">Gerencie reservas, comunicados e usuários.</p>
                    <Button onClick={() => onNavigate('manager')} className="w-full">
                        Acessar como Síndico
                    </Button>
                </Card>

                <Card className="text-center transform hover:scale-105 transition-transform duration-300">
                     <svg xmlns="http://www.w3.org/2000/svg" className={iconStyles} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20" />
                    </svg>
                    <h2 className="text-3xl font-bold text-condo-dark mb-2">Painel da Portaria</h2>
                    <p className="text-condo-text text-lg mb-6 min-h-[70px]">Informações do turno.<br/>Controle o acesso de visitantes.</p>
                    <Button onClick={() => onNavigate('doorman')} className="w-full">
                        Acessar como Porteiro
                    </Button>
                </Card>

                <Card className="text-center transform hover:scale-105 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className={iconStyles} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <h2 className="text-3xl font-bold text-condo-dark mb-2">Painel do Morador</h2>
                    <p className="text-condo-text text-lg mb-6 min-h-[70px]">Reserve áreas e gerencie seus visitantes.</p>
                    <Button onClick={() => onNavigate('resident')} className="w-full">
                        Acessar como Morador
                    </Button>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;