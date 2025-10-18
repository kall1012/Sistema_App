import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card } from './ui/Card';
import { UserRole } from '../types';

interface LoginScreenProps {
  onLogin: (email: string, pass: string) => Promise<{ success: boolean; message: string; needsConfirmation?: boolean; email?: string; }>;
  onRegister: (name: string, email: string, pass: string, role: UserRole) => Promise<boolean>;
  onConfirmAccount: (email: string, code: string) => Promise<boolean>;
  isLoading: boolean;
  registrationRole: UserRole;
  onBackToWelcome: () => void;
}

type FormStep = 'login' | 'register' | 'confirm';

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onRegister, onConfirmAccount, isLoading, registrationRole, onBackToWelcome }) => {
  const [formStep, setFormStep] = useState<FormStep>('login');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmationCode, setConfirmationCode] = useState('');
  const [emailForConfirmation, setEmailForConfirmation] = useState('');

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const clearForm = (keepEmail = false) => {
    setName('');
    if (!keepEmail) setEmail('');
    setPassword('');
    setConfirmPassword('');
    setConfirmationCode('');
    setError('');
    // Do not clear success message here
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    const result = await onLogin(email, password);
    if (!result.success) {
      setError(result.message);
      if (result.needsConfirmation && result.email) {
          setEmailForConfirmation(result.email);
          setFormStep('confirm');
      }
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    const success = await onRegister(name, email, password, registrationRole);
    if (success) {
      setEmailForConfirmation(email);
      clearForm(true);
      setSuccessMessage('Conta criada! Verifique seu e-mail para o código de confirmação.');
      setFormStep('confirm');
    } else {
      setError('Não foi possível criar a conta. O e-mail já pode estar em uso.');
    }
  };
  
  const handleConfirmationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    const success = await onConfirmAccount(emailForConfirmation, confirmationCode);
    if (!success) {
        setError('Código de confirmação inválido ou expirado.');
    }
    // If successful, the App component will handle the state change and render the dashboard.
  };

  const renderForm = () => {
    switch (formStep) {
      case 'confirm':
        return (
             <>
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-condo-primary">Confirmar E-mail</h1>
                    <p className="mt-4 text-lg text-condo-text">Enviamos um código de 6 dígitos para <span className="font-bold">{emailForConfirmation}</span>. Por favor, insira-o abaixo.</p>
                </div>
                <form onSubmit={handleConfirmationSubmit} className="mt-8 space-y-4">
                    <Input
                        id="confirmationCode"
                        label="Código de Confirmação"
                        type="text"
                        value={confirmationCode}
                        onChange={(e) => setConfirmationCode(e.target.value)}
                        required
                        placeholder="______"
                        maxLength={6}
                        inputMode="numeric"
                        pattern="\d{6}"
                    />
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? 'Confirmando...' : 'Confirmar Conta'}
                    </Button>
                </form>
                <div className="mt-6 text-center text-sm">
                    <button onClick={() => { clearForm(); setSuccessMessage(''); setFormStep('login'); }} className="text-condo-secondary hover:underline focus:outline-none">
                        Voltar para o Login
                    </button>
                    <span className="mx-2 text-gray-400">|</span>
                    <button onClick={onBackToWelcome} className="text-gray-500 hover:underline focus:outline-none">
                        Voltar à Tela Principal
                    </button>
                </div>
            </>
        );
      case 'register':
        return (
          <>
            <div className="text-center">
              <h1 className="text-4xl font-bold text-condo-primary">Criar Conta de {registrationRole}</h1>
              <p className="mt-4 text-lg text-condo-text">Preencha os dados para se cadastrar</p>
            </div>
            <form onSubmit={handleRegisterSubmit} className="mt-8 space-y-4">
              <Input 
                id="name"
                label="Nome Completo"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Seu nome completo"
              />
              <Input 
                id="email"
                label="E-mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="seu@email.com"
              />
              <Input 
                id="password"
                label="Senha"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
              <Input 
                id="confirmPassword"
                label="Confirmar Senha"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Criando...' : 'Criar Conta'}
              </Button>
            </form>
            <div className="mt-6 text-center text-sm">
              <button onClick={() => { clearForm(); setSuccessMessage(''); setFormStep('login'); }} className="text-condo-secondary hover:underline focus:outline-none">
                Já tem uma conta? Entrar
              </button>
              <span className="mx-2 text-gray-400">|</span>
              <button onClick={onBackToWelcome} className="text-gray-500 hover:underline focus:outline-none">
                Voltar
              </button>
            </div>
          </>
        );
      case 'login':
      default:
        const loginTitleMap: Record<UserRole, string> = {
            [UserRole.MANAGER]: 'Acessar como Síndico',
            [UserRole.DOORMAN]: 'Acessar como Porteiro',
            [UserRole.RESIDENT]: 'Acessar como Morador',
        };

        return (
          <>
            <div className="text-center">
              <h1 className="text-4xl font-bold text-condo-primary">{loginTitleMap[registrationRole]}</h1>
              <p className="mt-4 text-lg text-condo-text">Faça login para continuar</p>
            </div>
            <form onSubmit={handleLoginSubmit} className="mt-8 space-y-6">
              <Input 
                id="email"
                label="E-mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="seu@email.com"
                autoComplete="email"
              />
              <Input 
                id="password"
                label="Senha"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>
            <div className="mt-6 text-center text-sm">
              <button onClick={() => { clearForm(true); setSuccessMessage(''); setFormStep('register'); }} className="text-condo-secondary hover:underline focus:outline-none">
                Não tem uma conta? Criar conta
              </button>
              <span className="mx-2 text-gray-400">|</span>
              <button onClick={onBackToWelcome} className="text-gray-500 hover:underline focus:outline-none">
                Voltar
              </button>
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-condo-light">
      <Card className="w-full max-w-md">
        {error && <p className="mb-4 text-sm text-red-600 text-center p-3 bg-red-100 rounded-md">{error}</p>}
        {successMessage && <p className="mb-4 text-sm text-green-600 text-center p-3 bg-green-100 rounded-md">{successMessage}</p>}
        {renderForm()}
      </Card>
    </div>
  );
};

export default LoginScreen;