import React, { useState } from 'react';
import { ActivityLog, User, ActivityType, UserRole } from '../types';
import { api } from '../services/mockApi';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card } from './ui/Card';

interface TurnoverReportProps {
    user: User;
}

const getLocalYYYYMMDD = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const TurnoverReport: React.FC<TurnoverReportProps> = ({ user }) => {
    const today = getLocalYYYYMMDD(new Date());
    const [startDate, setStartDate] = useState(today);
    const [endDate, setEndDate] = useState(today);
    const [logs, setLogs] = useState<ActivityLog[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [reportGenerated, setReportGenerated] = useState(false);

    const handleGenerateReport = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!startDate || !endDate || startDate > endDate) {
            setError('A data de início não pode ser posterior à data de fim.');
            return;
        }
        setIsLoading(true);
        try {
            // Construct date range based on local timezone to avoid timezone issues
            const localStart = new Date(`${startDate}T00:00:00`);
            const localEnd = new Date(`${endDate}T23:59:59.999`);

            const fetchedLogs = await api.getActivityLogs(localStart.toISOString(), localEnd.toISOString());
            const filteredLogs = fetchedLogs.filter(log => log.type !== ActivityType.USER_CREATED);
            setLogs(filteredLogs);
            setReportGenerated(true);

            if (user.role === UserRole.DOORMAN) {
                await api.notifyManagerOfReport(user.name, startDate, endDate);
            }

        } catch (err) {
            setError('Ocorreu um erro ao buscar os registros.');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            const reportHTML = `
                <html>
                    <head>
                        <title>Relatório de Plantão - CondoApp</title>
                        <style>
                            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; padding: 20px; color: #333; }
                            h1, h2 { color: #1E3A8A; border-bottom: 2px solid #DBEAFE; padding-bottom: 8px; margin-bottom: 16px; }
                            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                            th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; font-size: 1rem; }
                            th { background-color: #f2f2f2; font-weight: bold; }
                            tr:nth-child(even) { background-color: #f9f9f9; }
                            .header-info { margin-bottom: 20px; }
                            .header-info p { margin: 4px 0; }
                            .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #777; }
                        </style>
                    </head>
                    <body>
                        <h1>Relatório de Atividades do Condomínio</h1>
                        <div class="header-info">
                            <p><strong>Período:</strong> ${new Date(startDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})} a ${new Date(endDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}</p>
                            <p><strong>Relatório gerado por:</strong> ${user.name} (${user.role})</p>
                            <p><strong>Data de Emissão:</strong> ${new Date().toLocaleString('pt-BR')}</p>
                        </div>
                        <h2>Registros de Atividades</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>Data/Hora</th>
                                    <th>Tipo</th>
                                    <th>Descrição</th>
                                    <th>Responsável</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${logs.map(log => `
                                    <tr>
                                        <td>${new Date(log.timestamp).toLocaleString('pt-BR')}</td>
                                        <td>${log.type}</td>
                                        <td>${log.description}</td>
                                        <td>${log.userName || 'N/A'}</td>
                                    </tr>
                                `).join('')}
                                ${logs.length === 0 ? '<tr><td colspan="4" style="text-align: center; padding: 20px;">Nenhum registro encontrado para este período.</td></tr>' : ''}
                            </tbody>
                        </table>
                        <div class="footer">
                            <p>CondoApp - Sistema de Gestão de Condomínio</p>
                        </div>
                    </body>
                </html>
            `;
            printWindow.document.write(reportHTML);
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
        }
    };

    return (
        <Card>
            <form onSubmit={handleGenerateReport} className="mb-6 p-4 border rounded-md bg-gray-50">
                <h3 className="text-xl font-semibold text-condo-text mb-3">Filtrar por Período</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <Input id="startDate" label="Data de Início" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
                    <Input id="endDate" label="Data de Fim" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
                </div>
                {error && <p className="text-red-500 text-base mt-2">{error}</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? 'Gerando...' : 'Gerar Relatório'}
                    </Button>
                    {reportGenerated && (
                         <Button onClick={handlePrint} variant="secondary" type="button" disabled={logs.length === 0}>
                            Imprimir Relatório
                        </Button>
                    )}
                </div>
            </form>
            
            {reportGenerated && (
                <div>
                    <h3 className="text-2xl font-bold text-condo-dark mb-4">Resultados do Relatório</h3>
                    <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 border-l-2 border-condo-light pl-4">
                        {logs.length > 0 ? logs.map(log => (
                            <div key={log.id} className="p-3 bg-white rounded-md border shadow-sm">
                                <div className="flex justify-between items-start">
                                    <p className="font-bold text-condo-primary text-lg">{log.type}</p>
                                    <span className="text-sm text-gray-500">{new Date(log.timestamp).toLocaleString('pt-BR')}</span>
                                </div>
                                <p className="mt-1 text-base text-condo-text">{log.description}</p>
                                <p className="mt-2 text-sm text-gray-400">Responsável: {log.userName || 'N/A'}</p>
                            </div>
                        )) : (
                            <p className="text-condo-text text-center py-8 text-base">Nenhum registro encontrado para o período selecionado.</p>
                        )}
                    </div>
                </div>
            )}
        </Card>
    );
};

export default TurnoverReport;