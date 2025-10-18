import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { User, Visitor, VisitorStatus, Notification, Reservation, CommonSpace, ReservationStatus, AudioAnnouncement, Announcement } from '../types';
import { api } from '../services/mockApi';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { Input } from './ui/Input';
import TurnoverReport from './TurnoverReport';

interface DoormanDashboardProps {
  user: User;
}

// --- Icon Components ---
const BellIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);
const CalendarIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);
const UsersIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.978 5.978 0 0112 13a5.979 5.979 0 012.172 8.197M12 13a4 4 0 110-5.292" />
    </svg>
);
const NotesIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);
const ReportIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);
const AudioIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
);
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;

// --- Dashboard Button ---
interface DashboardButtonProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  badgeCount?: number;
}
const DashboardButton: React.FC<DashboardButtonProps> = ({ title, description, icon, onClick, badgeCount }) => (
  <div onClick={onClick} className="relative bg-white rounded-lg shadow-md p-6 text-center transform hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-between">
    {badgeCount > 0 && (
      <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">{badgeCount}</span>
    )}
    <div>
        {icon}
        <h2 className="text-2xl font-bold text-condo-dark mt-2">{title}</h2>
        <p className="text-condo-text text-base mt-2 min-h-[50px]">{description}</p>
    </div>
  </div>
);

const visitorStatusColorMap: Record<VisitorStatus, string> = {
    [VisitorStatus.AUTHORIZED]: 'bg-blue-100 text-blue-800',
    [VisitorStatus.CHECKED_IN]: 'bg-green-100 text-green-800',
    [VisitorStatus.CHECKED_OUT]: 'bg-gray-100 text-gray-800',
};

const reservationStatusColorMap: Record<ReservationStatus, string> = {
    [ReservationStatus.APPROVED]: 'bg-green-100 text-green-800',
    [ReservationStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
    [ReservationStatus.REJECTED]: 'bg-red-100 text-red-800',
};

const initialVisitorFormState = {
    name: '',
    cpf: '',
    vehicle: '',
    carPlate: '',
    destinationBlock: '',
    destinationApartment: '',
};

const blockOptions = Array.from({ length: 9 }, (_, i) => String.fromCharCode('A'.charCodeAt(0) + i));
const apartmentOptions = [
    ...[...Array(4).keys()].map(i => i + 1), // 1 to 4
    ...[1, 2, 3].flatMap(floor => [...Array(4).keys()].map(unit => floor * 100 + unit + 1)) // 101-104, 201-204, 301-304
];

type ActiveSection = 'announcements' | 'reservations' | 'visitors' | 'notes' | 'report' | 'audio';

const DoormanDashboard: React.FC<DoormanDashboardProps> = ({ user }) => {
    const [todaysVisitors, setTodaysVisitors] = useState<Visitor[]>([]);
    const [allResidents, setAllResidents] = useState<User[]>([]);
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [commonSpaces, setCommonSpaces] = useState<CommonSpace[]>([]);
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [audioAnnouncements, setAudioAnnouncements] = useState<AudioAnnouncement[]>([]);
    const [filter, setFilter] = useState('');
    const [shiftNotes, setShiftNotes] = useState('');
    const [notesStatus, setNotesStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    const [isVisitorModalOpen, setVisitorModalOpen] = useState(false);
    const [visitorFormData, setVisitorFormData] = useState(initialVisitorFormState);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadAnnouncementsCount, setUnreadAnnouncementsCount] = useState(0);
    const [unreadAudiosCount, setUnreadAudiosCount] = useState(0);
    
    const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);
    const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

    const [activeSection, setActiveSection] = useState<ActiveSection | null>(null);

    const fetchData = useCallback(async () => {
        const [visitors, residents, notifs, reservs, spaces, audios, anns] = await Promise.all([
            api.getTodaysVisitors(),
            api.getResidents(),
            api.getNotifications(user.id),
            api.getAllReservations(),
            api.getCommonSpaces(),
            api.getAudioAnnouncements(),
            api.getAnnouncements(),
        ]);
        setTodaysVisitors(visitors);
        setAllResidents(residents);
        setNotifications(notifs);
        setReservations(reservs);
        setCommonSpaces(spaces);
        setAudioAnnouncements(audios);
        setAnnouncements(anns.sort((a, b) => new Date(b.sentDate).getTime() - new Date(a.sentDate).getTime()));


        const announcementNotifs = notifs.filter(n => n.message.includes('comunicado do síndico')).length;
        const audioNotifs = notifs.filter(n => n.message.includes('comunicado em áudio')).length;
        setUnreadAnnouncementsCount(announcementNotifs);
        setUnreadAudiosCount(audioNotifs);
    }, [user.id]);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 10000); // Refresh every 10 seconds
        return () => clearInterval(interval);
    }, [fetchData]);

    const handleSectionClick = async (section: ActiveSection | null) => {
        if (section === 'announcements' && unreadAnnouncementsCount > 0) {
            const notifIds = notifications.filter(n => n.message.includes('comunicado do síndico')).map(n => n.id);
            if (notifIds.length > 0) await api.markNotificationsAsRead(user.id, notifIds);
            fetchData(); 
        }
        if (section === 'audio' && unreadAudiosCount > 0) {
            const notifIds = notifications.filter(n => n.message.includes('comunicado em áudio')).map(n => n.id);
            if (notifIds.length > 0) await api.markNotificationsAsRead(user.id, notifIds);
            fetchData();
        }
        if (section === 'report') {
             const reportNotifIds = notifications
                .filter(n => n.message.toLowerCase().includes('anotações de turno') || n.message.toLowerCase().includes('relatório'))
                .map(n => n.id);

            if (reportNotifIds.length > 0) {
                await api.markNotificationsAsRead(user.id, reportNotifIds);
                fetchData();
            }
        }
        setActiveSection(section);
    };

    useEffect(() => {
        const timer = setInterval(() => setCurrentDateTime(new Date()), 1000); // Update every second
        return () => clearInterval(timer);
    }, []);

    // --- Notification Counts ---
    const reportNotificationCount = useMemo(() => {
        return notifications.filter(
            n => n.message.toLowerCase().includes('anotações de turno') || n.message.toLowerCase().includes('relatório')
        ).length;
    }, [notifications]);
    
    const handleStatusUpdate = async (id: number, status: VisitorStatus) => {
        await api.updateVisitorStatus(id, status);
        fetchData();
    };

    const getUserInfo = (residentId: number) => {
        const resident = allResidents.find(u => u.id === residentId);
        return resident ? `${resident.name} (Apto ${resident.block}-${resident.apartment})` : 'Desconhecido';
    };
    
    const getSpaceName = (spaceId: number) => {
        const space = commonSpaces.find(s => s.id === spaceId);
        return space ? space.name : 'Espaço Desconhecido';
    };

    const handleSaveNotes = async () => {
        if (!shiftNotes.trim()) return;
        setNotesStatus(null);
        try {
            await api.saveShiftNotes(shiftNotes, user.name);
            setNotesStatus({ type: 'success', message: 'Anotações salvas com sucesso e adicionadas ao Relatório de Plantão.' });
            setShiftNotes('');
            fetchData(); // Fetch new data to get the notification for the report
            setTimeout(() => setNotesStatus(null), 5000); // Hide message after 5 seconds
        } catch (error) {
            setNotesStatus({ type: 'error', message: 'Ocorreu um erro ao salvar as anotações. Tente novamente.' });
            console.error("Failed to save shift notes:", error);
        }
    };
    
    const handleOpenVisitorModal = () => setVisitorModalOpen(true);
    const handleCloseVisitorModal = () => {
        setVisitorModalOpen(false);
        setVisitorFormData(initialVisitorFormState);
    };
    
    const handleVisitorFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setVisitorFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleVisitorSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const selectedResident = allResidents.find(r => 
            r.block === visitorFormData.destinationBlock && 
            r.apartment === visitorFormData.destinationApartment
        );

        if (!selectedResident) {
            alert('Morador de destino inválido. Verifique o bloco e apartamento.');
            return;
        }

        await api.createVisitor({
            residentId: selectedResident.id,
            name: visitorFormData.name,
            cpf: visitorFormData.cpf,
            vehicle: visitorFormData.vehicle,
            carPlate: visitorFormData.carPlate,
            visitDate: new Date().toISOString().split('T')[0],
            entryTime: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit'}),
            destinationBlock: visitorFormData.destinationBlock,
            destinationApartment: visitorFormData.destinationApartment,
        });

        handleCloseVisitorModal();
        fetchData();
    };
    
    const handleVisitorRowClick = (event: React.MouseEvent, visitor: Visitor) => {
        if ((event.target as HTMLElement).closest('button')) {
            return;
        }
        setSelectedVisitor(visitor);
    };

    const filteredVisitors = useMemo(() => todaysVisitors.filter(v => {
        const searchTerm = filter.toLowerCase();
        const destination = `Bloco ${v.destinationBlock} - Apto ${v.destinationApartment}`.toLowerCase();
        
        return v.name.toLowerCase().includes(searchTerm) ||
            (v.cpf && v.cpf.toLowerCase().includes(searchTerm)) ||
            (v.vehicle && v.vehicle.toLowerCase().includes(searchTerm)) ||
            (v.carPlate && v.carPlate.toLowerCase().includes(searchTerm)) ||
            getUserInfo(v.residentId).toLowerCase().includes(searchTerm) ||
            (v.destinationBlock && v.destinationApartment && destination.includes(searchTerm));
    }), [todaysVisitors, filter, allResidents]);

    const upcomingReservations = useMemo(() => {
        const today = new Date().toISOString().split('T')[0];
        return reservations
            .filter(r => r.date >= today)
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [reservations]);

    const sectionTitles: Record<ActiveSection, string> = {
        announcements: 'Comunicados Recebidos',
        reservations: 'Solicitações de Reserva',
        visitors: `Visitantes Autorizados para Hoje (${new Date().toLocaleDateString('pt-BR')})`,
        notes: 'Anotações do Turno',
        report: 'Relatório de Plantão',
        audio: 'Áudios Recebidos',
    };

    const menuItems: {
        id: ActiveSection;
        title: string;
        icon: React.FC<{ className?: string }>;
        badgeCount?: number;
    }[] = useMemo(() => [
        { id: 'visitors', title: 'Visitantes', icon: UsersIcon },
        { id: 'reservations', title: 'Reservas', icon: CalendarIcon },
        { id: 'announcements', title: 'Comunicados Recebidos', icon: BellIcon, badgeCount: unreadAnnouncementsCount },
        { id: 'audio', title: 'Áudios Recebidos', icon: AudioIcon, badgeCount: unreadAudiosCount },
        { id: 'notes', title: 'Anotações do Turno', icon: NotesIcon },
        { id: 'report', title: 'Relatório de Plantão', icon: ReportIcon, badgeCount: reportNotificationCount },
    ], [reportNotificationCount, unreadAnnouncementsCount, unreadAudiosCount]);

    // --- RENDER FUNCTIONS FOR DETAILED SECTIONS ---
    const renderAnnouncementsSection = () => (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {announcements.length > 0 ? (
                    announcements.map(a => (
                        <div key={a.id} className="p-4 bg-gray-50 rounded-md border">
                            <h3 className="font-bold text-xl text-condo-dark">{a.title}</h3>
                            <p className="text-base text-gray-500 mb-2">
                                Enviado em: {new Date(a.sentDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}
                            </p>
                            <p className="text-condo-text text-base">{a.message}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-condo-text text-center py-8 text-base">Nenhum comunicado foi enviado ainda.</p>
                )}
            </div>
        </div>
    );
    
    const renderReservationsSection = () => (
         <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {upcomingReservations.length > 0 ? upcomingReservations.map(r => (
                    <div 
                        key={r.id}
                        onClick={() => setSelectedReservation(r)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedReservation(r)}
                        className="w-full text-left p-4 bg-gray-50 rounded-lg border flex justify-between items-start hover:bg-condo-light cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-condo-secondary"
                    >
                        <div>
                            <p className="font-bold text-xl text-condo-dark">{getSpaceName(r.spaceId)}</p>
                            <p className="text-base text-condo-text font-semibold">{getUserInfo(r.residentId)}</p>
                            <p className="text-base text-gray-500">
                                {new Date(r.date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })} | {r.startTime} - {r.endTime}
                            </p>
                        </div>
                        <span className={`px-2 py-1 text-sm font-semibold rounded-full ${reservationStatusColorMap[r.status]}`}>
                            {r.status}
                        </span>
                    </div>
                )) : <p className="text-condo-text text-base">Nenhuma reserva futura encontrada.</p>}
            </div>
        </div>
    );

    const renderVisitorsSection = () => (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                <input
                    type="text"
                    placeholder="Buscar por nome, CPF, veículo, placa..."
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full sm:w-auto flex-grow px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-base"
                />
                <Button onClick={handleOpenVisitorModal}>Inserir Visitante</Button>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Visitante</th>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Autorizado Por</th>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {filteredVisitors.length > 0 ? filteredVisitors.map(v => (
                            <tr 
                                key={v.id}
                                onClick={(e) => handleVisitorRowClick(e, v)}
                                className="hover:bg-gray-50 cursor-pointer"
                            >
                                <td className="py-4 px-4 whitespace-nowrap">
                                    <p className="font-medium text-condo-dark text-base">{v.name}</p>
                                    <p className="text-base text-gray-500">Destino: Bloco {v.destinationBlock} - {v.destinationApartment}</p>
                                </td>
                                <td className="py-4 px-4 whitespace-nowrap text-base text-gray-500">{getUserInfo(v.residentId)}</td>
                                <td className="py-4 px-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-sm leading-5 font-semibold rounded-full ${visitorStatusColorMap[v.status]}`}>
                                        {v.status}
                                    </span>
                                </td>
                                <td className="py-4 px-4 whitespace-nowrap text-base font-medium space-x-2">
                                    {v.status === VisitorStatus.AUTHORIZED && (
                                        <Button onClick={() => handleStatusUpdate(v.id, VisitorStatus.CHECKED_IN)} variant="success" className="text-sm px-2 py-1">Registrar Entrada</Button>
                                    )}
                                    {v.status === VisitorStatus.CHECKED_IN && (
                                        <Button onClick={() => handleStatusUpdate(v.id, VisitorStatus.CHECKED_OUT)} variant="secondary" className="text-sm px-2 py-1">Registrar Saída</Button>
                                    )}
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={4} className="text-center py-10 text-gray-500 text-base">Nenhum visitante encontrado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
    
    const renderNotesSection = () => (
         <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-3 flex-wrap gap-2">
                <p className="text-base text-condo-text">
                    Registre ocorrências, informações importantes ou qualquer outra anotação relevante sobre o seu turno.
                </p>
                <p className="text-base text-gray-600 font-semibold bg-gray-100 px-3 py-1 rounded-md">
                    {currentDateTime.toLocaleString('pt-BR')}
                </p>
            </div>
            <textarea
                value={shiftNotes}
                onChange={(e) => setShiftNotes(e.target.value)}
                rows={12}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base"
                placeholder="Digite suas anotações aqui..."
            />
            {notesStatus && (
                <div className={`mt-4 p-3 rounded-md text-base ${notesStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {notesStatus.message}
                </div>
            )}
            <div className="text-right mt-4">
                <Button onClick={handleSaveNotes} disabled={!shiftNotes.trim()}>
                    Salvar Anotações
                </Button>
            </div>
        </div>
    );
    
    const renderReportSection = () => <TurnoverReport user={user} />;
    
    const renderAudioSection = () => (
        <div className="bg-white p-6 rounded-lg shadow-md">
            {audioAnnouncements.length > 0 ? (
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    {audioAnnouncements.map(audio => (
                        <div key={audio.id} className="p-4 bg-gray-50 rounded-md border">
                            <h3 className="font-bold text-xl text-condo-dark">{audio.title}</h3>
                            <p className="text-base text-gray-500 mb-2">
                                Enviado em: {new Date(audio.sentDate).toLocaleString('pt-BR')}
                            </p>
                            <audio controls src={audio.audioUrl} className="w-full">
                                Seu navegador não suporta o elemento de áudio.
                            </audio>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-condo-text text-center py-8 text-base">Nenhum comunicado em áudio foi enviado ainda.</p>
            )}
        </div>
    );

    const renderActiveSection = () => {
        switch (activeSection) {
            case 'announcements': return renderAnnouncementsSection();
            case 'reservations': return renderReservationsSection();
            case 'visitors': return renderVisitorsSection();
            case 'notes': return renderNotesSection();
            case 'report': return renderReportSection();
            case 'audio': return renderAudioSection();
            default: return null;
        }
    };
    
    const renderDashboardView = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <DashboardButton
                title="Comunicados Recebidos"
                description="Veja as últimas atividades e comunicados importantes."
                icon={<BellIcon />}
                onClick={() => handleSectionClick('announcements')}
                badgeCount={unreadAnnouncementsCount}
            />
            <DashboardButton
                title="Áudios Recebidos"
                description="Ouça os comunicados em áudio do síndico."
                icon={<AudioIcon />}
                onClick={() => handleSectionClick('audio')}
                badgeCount={unreadAudiosCount}
            />
            <DashboardButton
                title="Solicitações de Reserva"
                description="Consulte as reservas de áreas comuns aprovadas e pendentes."
                icon={<CalendarIcon />}
                onClick={() => handleSectionClick('reservations')}
            />
            <DashboardButton
                title="Visitantes Autorizados"
                description="Controle a entrada e saída de visitantes para hoje."
                icon={<UsersIcon />}
                onClick={() => handleSectionClick('visitors')}
            />
            <DashboardButton
                title="Anotações do Turno"
                description="Registre e consulte ocorrências do seu turno."
                icon={<NotesIcon />}
                onClick={() => handleSectionClick('notes')}
            />
            <DashboardButton
                title="Relatório de Plantão"
                description="Gere um relatório de atividades do condomínio."
                icon={<ReportIcon />}
                onClick={() => handleSectionClick('report')}
                badgeCount={reportNotificationCount}
            />
        </div>
    );

    return (
        <div className="flex gap-6">
             {/* Sidebar */}
            <nav className="w-64 bg-white rounded-lg shadow-md p-4 flex-shrink-0 hidden md:block">
                <ul className="space-y-2">
                    <li>
                        <button
                            onClick={() => handleSectionClick(null)}
                            className={`group w-full text-left flex items-center space-x-3 p-3 rounded-md transition-colors font-medium text-lg ${!activeSection ? 'bg-condo-light text-condo-primary' : 'text-condo-text hover:bg-gray-100'}`}
                        >
                            <HomeIcon />
                            <span>Painel Principal</span>
                        </button>
                    </li>
                    {menuItems.map(item => {
                         const Icon = item.icon;
                         return (
                         <li key={item.id}>
                            <button
                                onClick={() => handleSectionClick(item.id as ActiveSection)}
                                className={`group w-full text-left flex items-center justify-between p-3 rounded-md transition-colors font-medium text-lg ${activeSection === item.id ? 'bg-condo-light text-condo-primary' : 'text-condo-text hover:bg-gray-100'}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <Icon className="h-5 w-5 text-condo-text group-hover:text-condo-primary transition-colors" />
                                    <span>{item.title}</span>
                                </div>
                                {item.badgeCount > 0 && (
                                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">{item.badgeCount}</span>
                                )}
                            </button>
                        </li>
                     );
                    })}
                </ul>
            </nav>

            {/* Main Content */}
            <div className="flex-1 space-y-6">
                <div className="flex justify-between items-center flex-wrap gap-4">
                    <h1 className={`text-3xl font-bold text-condo-dark ${!activeSection ? 'w-full text-center' : ''}`}>
                        {activeSection ? sectionTitles[activeSection] : 'Painel do Porteiro'}
                    </h1>
                    {activeSection && (
                        <Button onClick={() => handleSectionClick(null)} variant="secondary" className="flex items-center space-x-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            <span>Voltar</span>
                        </Button>
                    )}
                </div>
                
                {activeSection === null ? renderDashboardView() : renderActiveSection()}
            </div>

            <Modal isOpen={isVisitorModalOpen} onClose={handleCloseVisitorModal} title="Inserir Novo Visitante">
                <form onSubmit={handleVisitorSubmit} className="space-y-4">
                    <Input id="name" label="Nome Completo do Visitante" type="text" value={visitorFormData.name} onChange={handleVisitorFormChange} required />
                    <Input id="cpf" label="CPF do Visitante" type="text" value={visitorFormData.cpf} onChange={handleVisitorFormChange} />
                    <Input id="vehicle" label="Veículo (Opcional)" type="text" value={visitorFormData.vehicle} onChange={handleVisitorFormChange} placeholder="Ex: Honda Civic" />
                    <Input id="carPlate" label="Placa (Opcional)" type="text" value={visitorFormData.carPlate} onChange={handleVisitorFormChange} />
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="destinationBlock" className="block text-base font-medium text-condo-text">Bloco de Destino</label>
                            <select
                                id="destinationBlock"
                                value={visitorFormData.destinationBlock}
                                onChange={handleVisitorFormChange}
                                required
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base"
                            >
                                <option value="">Selecione</option>
                                {blockOptions.map(block => <option key={block} value={block}>{block}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="destinationApartment" className="block text-base font-medium text-condo-text">Apto de Destino</label>
                            <select
                                id="destinationApartment"
                                value={visitorFormData.destinationApartment}
                                onChange={handleVisitorFormChange}
                                required
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base"
                            >
                                <option value="">Selecione</option>
                                {apartmentOptions.map(apt => <option key={apt} value={apt}>{apt}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="text-right pt-4">
                        <Button type="submit">Adicionar Visitante</Button>
                    </div>
                </form>
            </Modal>
            
            {/* Detail Modals */}
             <Modal isOpen={!!selectedReservation} onClose={() => setSelectedReservation(null)} title="Detalhes da Reserva">
                {selectedReservation && (
                    <dl className="space-y-2 text-base">
                        <div className="flex justify-between"><dt className="font-medium text-condo-text">Espaço</dt><dd className="text-right text-gray-800 font-semibold">{getSpaceName(selectedReservation.spaceId)}</dd></div>
                        <div className="flex justify-between"><dt className="font-medium text-condo-text">Solicitante</dt><dd className="text-right text-gray-800">{getUserInfo(selectedReservation.residentId)}</dd></div>
                        <div className="flex justify-between"><dt className="font-medium text-condo-text">Data</dt><dd className="text-right text-gray-800">{new Date(selectedReservation.date).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}</dd></div>
                        <div className="flex justify-between"><dt className="font-medium text-condo-text">Horário</dt><dd className="text-right text-gray-800">{selectedReservation.startTime} - {selectedReservation.endTime}</dd></div>
                        <div className="flex justify-between items-center">
                            <dt className="font-medium text-condo-text">Status</dt>
                            <dd><span className={`px-2 py-1 text-sm font-semibold rounded-full ${reservationStatusColorMap[selectedReservation.status]}`}>{selectedReservation.status}</span></dd>
                        </div>
                    </dl>
                )}
            </Modal>

            <Modal isOpen={!!selectedVisitor} onClose={() => setSelectedVisitor(null)} title="Detalhes do Visitante">
                {selectedVisitor && (
                     <dl className="space-y-2 text-base">
                        <div className="flex justify-between"><dt className="font-medium text-condo-text">Nome</dt><dd className="text-right text-gray-800 font-semibold">{selectedVisitor.name}</dd></div>
                        <div className="flex justify-between"><dt className="font-medium text-condo-text">Autorizado por</dt><dd className="text-right text-gray-800">{getUserInfo(selectedVisitor.residentId)}</dd></div>
                         {selectedVisitor.cpf && <div className="flex justify-between"><dt className="font-medium text-condo-text">CPF</dt><dd className="text-right text-gray-800">{selectedVisitor.cpf}</dd></div>}
                         {selectedVisitor.vehicle && <div className="flex justify-between"><dt className="font-medium text-condo-text">Veículo</dt><dd className="text-right text-gray-800">{selectedVisitor.vehicle}</dd></div>}
                         {selectedVisitor.carPlate && <div className="flex justify-between"><dt className="font-medium text-condo-text">Placa</dt><dd className="text-right text-gray-800">{selectedVisitor.carPlate}</dd></div>}
                        <div className="flex justify-between"><dt className="font-medium text-condo-text">Destino</dt><dd className="text-right text-gray-800">Bloco {selectedVisitor.destinationBlock} - Apto {selectedVisitor.destinationApartment}</dd></div>
                        <div className="flex justify-between"><dt className="font-medium text-condo-text">Entrada Prevista</dt><dd className="text-right text-gray-800">{selectedVisitor.entryTime}</dd></div>
                        <div className="flex justify-between items-center"><dt className="font-medium text-condo-text">Status</dt><dd><span className={`px-2 py-1 text-sm font-semibold rounded-full ${visitorStatusColorMap[selectedVisitor.status]}`}>{selectedVisitor.status}</span></dd></div>
                    </dl>
                )}
            </Modal>
        </div>
    );
};

export default DoormanDashboard;