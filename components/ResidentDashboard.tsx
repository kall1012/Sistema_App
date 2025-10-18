import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { User, Reservation, Visitor, CommonSpace, ReservationStatus, GalleryImage, AudioAnnouncement, Announcement, Notification } from '../types';
import { api } from '../services/mockApi';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Modal } from './ui/Modal';

// --- Icon Components ---
const CalendarIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);
const UsersIcon = ({ className }: { className?: string }) => (
     <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);
const ImageIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const PartyIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l2 2 4-4" />
    </svg>
);

const AudioIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
);

const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;

const MegaphoneIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.104 9.168-5.182M13 5.882V19.24" />
    </svg>
);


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


const statusColorMap: Record<ReservationStatus, string> = {
    [ReservationStatus.APPROVED]: 'bg-green-100 text-green-800',
    [ReservationStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
    [ReservationStatus.REJECTED]: 'bg-red-100 text-red-800',
};

const blockOptions = Array.from({ length: 9 }, (_, i) => String.fromCharCode('A'.charCodeAt(0) + i));
const apartmentOptions = [
    ...[...Array(4).keys()].map(i => i + 1), // 1 to 4
    ...[1, 2, 3].flatMap(floor => [...Array(4).keys()].map(unit => floor * 100 + unit + 1)) // 101-104, 201-204, 301-304
];

type ActiveSection = 'reservations' | 'visitors' | 'gallery' | 'party_room_reservations' | 'audio' | 'announcements';

// FIX: Defined the missing 'ResidentDashboardProps' interface.
interface ResidentDashboardProps {
    user: User;
}

const ResidentDashboard: React.FC<ResidentDashboardProps> = ({ user }) => {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [visitors, setVisitors] = useState<Visitor[]>([]);
    const [commonSpaces, setCommonSpaces] = useState<CommonSpace[]>([]);
    const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
    const [partyRoomReservations, setPartyRoomReservations] = useState<Reservation[]>([]);
    const [audioAnnouncements, setAudioAnnouncements] = useState<AudioAnnouncement[]>([]);
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadAnnouncementsCount, setUnreadAnnouncementsCount] = useState(0);
    const [unreadAudiosCount, setUnreadAudiosCount] = useState(0);


    const [isReservationModalOpen, setReservationModalOpen] = useState(false);
    const [isVisitorModalOpen, setVisitorModalOpen] = useState(false);
    
    const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
    const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

    const [activeSection, setActiveSection] = useState<ActiveSection | null>(null);

    // Reservation Form State
    const [spaceId, setSpaceId] = useState('');
    const [date, setDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    
    // Visitor Form State
    const [visitorName, setVisitorName] = useState('');
    const [destinationBlock, setDestinationBlock] = useState(blockOptions[0]);
    const [destinationApartment, setDestinationApartment] = useState(String(apartmentOptions[0]));

    // Generate time options for reservation dropdowns
    const timeOptions = useMemo(() => {
        const options = [];
        for (let h = 9; h <= 22; h++) {
            for (let m = 0; m < 60; m += 30) {
                if (h === 22 && m > 0) continue;
                const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
                options.push(time);
            }
        }
        return options;
    }, []);

    const startTimeOptions = timeOptions.slice(0, -1); // The last option (22:00) cannot be a start time

    const endTimeOptions = useMemo(() => {
        if (!startTime) {
            return timeOptions.slice(1); // Cannot end at the first possible time (09:00)
        }
        return timeOptions.filter(time => time > startTime);
    }, [startTime, timeOptions]);

    const handleStartTimeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStartTime = e.target.value;
        setStartTime(newStartTime);
        if (endTime && newStartTime >= endTime) {
            setEndTime(''); // Reset end time if it's no longer valid
        }
    };

    const fetchData = useCallback(async () => {
        const [res, vis, spaces, images, partyRoomRes, audios, anns, notifs] = await Promise.all([
            api.getReservationsByResident(user.id),
            api.getVisitorsByResident(user.id),
            api.getCommonSpaces(),
            api.getGalleryImages(),
            api.getApprovedPartyRoomReservations(),
            api.getAudioAnnouncements(),
            api.getAnnouncements(),
            api.getNotifications(user.id)
        ]);
        setReservations(res);
        setVisitors(vis);
        setCommonSpaces(spaces);
        setGalleryImages(images);
        setPartyRoomReservations(partyRoomRes);
        setAudioAnnouncements(audios);
        setAnnouncements(anns.sort((a, b) => new Date(b.sentDate).getTime() - new Date(a.sentDate).getTime()));
        setNotifications(notifs);

        const announcementNotifs = notifs.filter(n => n.message.includes('comunicado do síndico')).length;
        const audioNotifs = notifs.filter(n => n.message.includes('comunicado em áudio')).length;
        setUnreadAnnouncementsCount(announcementNotifs);
        setUnreadAudiosCount(audioNotifs);
    }, [user.id]);

    useEffect(() => {
        fetchData();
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
        setActiveSection(section);
    };

    const handleReservationSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!startTime || !endTime || startTime >= endTime) {
            alert('O horário de término deve ser posterior ao horário de início.');
            return;
        }
        await api.createReservation({ residentId: user.id, spaceId: parseInt(spaceId), date, startTime, endTime });
        setReservationModalOpen(false);
        fetchData();
        // Reset form
        setSpaceId(''); setDate(''); setStartTime(''); setEndTime('');
    };

    const handleVisitorSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const now = new Date();
        const visitDate = now.toISOString().split('T')[0];
        const entryTime = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit'});

        await api.createVisitor({ 
            residentId: user.id, 
            name: visitorName, 
            visitDate, 
            entryTime, 
            destinationBlock, 
            destinationApartment 
        });
        setVisitorModalOpen(false);
        fetchData();
        // Reset form
        setVisitorName('');
        setDestinationBlock(blockOptions[0]); 
        setDestinationApartment(String(apartmentOptions[0]));
    };

    const handleDeleteVisitor = async (visitorId: number) => {
        if (window.confirm('Tem certeza que deseja excluir este visitante?')) {
            await api.deleteVisitor(visitorId);
            fetchData();
        }
    };
    
    const sectionTitles: Record<ActiveSection, string> = {
        reservations: 'Minhas Reservas',
        visitors: 'Visitantes Cadastrados',
        gallery: 'Galeria de Fotos',
        party_room_reservations: 'Reservas do Salão de Festas',
        audio: 'Áudios Recebidos',
        announcements: 'Comunicados Recebidos',
    };

    const menuItems: {
        id: ActiveSection;
        title: string;
        icon: React.FC<{ className?: string }>;
        badgeCount?: number;
    }[] = useMemo(() => [
        { id: 'reservations', title: 'Minhas Reservas', icon: CalendarIcon, badgeCount: reservations.length },
        { id: 'party_room_reservations', title: 'Reservas (Salão)', icon: PartyIcon },
        { id: 'visitors', title: 'Visitantes', icon: UsersIcon, badgeCount: visitors.length },
        { id: 'gallery', title: 'Galeria', icon: ImageIcon },
        { id: 'audio', title: 'Áudios Recebidos', icon: AudioIcon, badgeCount: unreadAudiosCount },
        { id: 'announcements', title: 'Comunicados Recebidos', icon: MegaphoneIcon, badgeCount: unreadAnnouncementsCount },
    ], [reservations, visitors, unreadAnnouncementsCount, unreadAudiosCount]);

    const renderReservationsSection = () => (
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
            <div className="text-right">
                <Button onClick={() => setReservationModalOpen(true)}>Fazer Nova Reserva</Button>
            </div>
            {reservations.length > 0 ? reservations.map(r => {
                 const space = commonSpaces.find(s => s.id === r.spaceId);
                 return (
                    <div
                        key={r.id}
                        onClick={() => setSelectedReservation(r)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedReservation(r)}
                        className="p-3 bg-gray-50 rounded-md border hover:bg-condo-light cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-condo-secondary"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-bold text-lg">{space?.name}</p>
                                <p className="text-base text-gray-500">{new Date(r.date).toLocaleDateString('pt-BR', {timeZone: 'UTC'})} | {r.startTime} - {r.endTime}</p>
                            </div>
                            <span className={`px-2 py-1 text-sm font-semibold rounded-full ${statusColorMap[r.status]}`}>
                                {r.status}
                            </span>
                        </div>
                    </div>
                 );
            }) : <p className="text-condo-text text-base">Nenhuma reserva encontrada.</p>}
        </div>
    );
    
    const renderVisitorsSection = () => (
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
            <div className="text-right">
                 <Button onClick={() => setVisitorModalOpen(true)} variant="secondary">Adicionar Visitante</Button>
            </div>
            {visitors.length > 0 ? visitors.map(v => (
                 <div 
                    key={v.id}
                    onClick={(e) => {
                        if ((e.target as HTMLElement).closest('button')) return;
                        setSelectedVisitor(v);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            if ((e.target as HTMLElement).closest('button')) return;
                            setSelectedVisitor(v);
                        }
                    }}
                    role="button"
                    tabIndex={0}
                    className="p-3 bg-gray-50 rounded-md border hover:bg-condo-light cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-condo-secondary"
                 >
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-bold text-lg">{v.name}</p>
                            <p className="text-base text-gray-500">Data: {new Date(v.visitDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})} às {v.entryTime}</p>
                            <p className="text-base font-medium text-blue-600 mt-1">{v.status}</p>
                        </div>
                        <Button onClick={() => handleDeleteVisitor(v.id)} variant="danger" className="text-sm px-2 py-1">Excluir</Button>
                    </div>
                </div>
            )) : <p className="text-condo-text text-base">Nenhum visitante cadastrado.</p>}
        </div>
    );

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

    const renderGallerySection = () => (
        <div className="bg-white p-6 rounded-lg shadow-md">
            {galleryImages.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryImages.map(image => (
                        <div 
                            key={image.id} 
                            className="group relative rounded-lg overflow-hidden cursor-pointer"
                            onClick={() => setSelectedImage(image)}
                            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedImage(image)}
                            tabIndex={0}
                            role="button"
                            aria-label={`Ver imagem: ${image.title}`}
                        >
                            <img src={image.imageUrl} alt={image.title} className="w-full h-40 object-cover transform group-hover:scale-110 transition-transform duration-300" />
                            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-2 transition-opacity opacity-0 group-hover:opacity-100">
                                <p className="text-white text-base font-semibold">{image.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-condo-text text-center py-8 text-base">Nenhuma foto na galeria ainda.</p>
            )}
        </div>
    );
    
    const renderAudioSection = () => (
        <div className="bg-white p-6 rounded-lg shadow-md">
            {audioAnnouncements.length > 0 ? (
                <div className="space-y-4">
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


    const renderPartyRoomReservationsSection = () => (
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
            <h3 className="text-2xl font-bold text-condo-dark">Datas e Horários Aprovados</h3>
            <p className="text-condo-text text-base">Estas são as reservas já confirmadas para o Salão de Festas. O espaço não está disponível nestes períodos.</p>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                {partyRoomReservations.length > 0 ? (
                    [...partyRoomReservations]
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime() || a.startTime.localeCompare(b.startTime))
                    .map(r => (
                        <div key={r.id} className="p-3 bg-green-50 rounded-md border border-green-200">
                             <p className="font-bold text-lg text-green-800">
                                {new Date(r.date).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
                            </p>
                            <p className="text-base text-gray-600">
                                Das <strong>{r.startTime}</strong> às <strong>{r.endTime}</strong>
                            </p>
                        </div>
                    ))
                ) : (
                    <p className="text-condo-text text-center py-8 text-base">Nenhuma reserva aprovada para o Salão de Festas no momento.</p>
                )}
            </div>
        </div>
    );

    const renderActiveSection = () => {
        switch (activeSection) {
            case 'reservations': return renderReservationsSection();
            case 'visitors': return renderVisitorsSection();
            case 'gallery': return renderGallerySection();
            case 'party_room_reservations': return renderPartyRoomReservationsSection();
            case 'audio': return renderAudioSection();
            case 'announcements': return renderAnnouncementsSection();
            default: return null;
        }
    };
    
    const renderDashboardView = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            <DashboardButton 
                title="Minhas Reservas"
                description="Consulte o estado das suas reservas de áreas comuns."
                icon={<CalendarIcon />}
                onClick={() => handleSectionClick('reservations')}
                badgeCount={reservations.length}
            />
            <DashboardButton
                title="Reservas do Salão de Festas"
                description="Veja as datas e horários já reservados no Salão de Festas."
                icon={<PartyIcon />}
                onClick={() => handleSectionClick('party_room_reservations')}
            />
            <DashboardButton 
                title="Visitantes Cadastrados"
                description="Veja os visitantes que você autorizou."
                icon={<UsersIcon />}
                onClick={() => handleSectionClick('visitors')}
                badgeCount={visitors.length}
            />
             <DashboardButton 
                title="Galeria de Fotos"
                description="Veja as fotos de eventos e áreas do condomínio."
                icon={<ImageIcon />}
                onClick={() => handleSectionClick('gallery')}
            />
            <DashboardButton 
                title="Áudios Recebidos"
                description="Ouça os comunicados em áudio enviados pelo síndico."
                icon={<AudioIcon />}
                onClick={() => handleSectionClick('audio')}
                badgeCount={unreadAudiosCount}
            />
             <DashboardButton 
                title="Comunicados Recebidos"
                description="Leia os comunicados e avisos importantes do síndico."
                icon={<MegaphoneIcon />}
                onClick={() => handleSectionClick('announcements')}
                badgeCount={unreadAnnouncementsCount}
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
                        {activeSection ? sectionTitles[activeSection] : 'Painel do Morador'}
                    </h1>
                    {activeSection && (
                        <Button onClick={() => handleSectionClick(null)} variant="secondary">Voltar</Button>
                    )}
                </div>
                
                {activeSection === null ? renderDashboardView() : renderActiveSection()}
            </div>
            
            {/* Reservation Modal */}
            <Modal isOpen={isReservationModalOpen} onClose={() => setReservationModalOpen(false)} title="Fazer Nova Reserva">
                <form onSubmit={handleReservationSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="space" className="block text-base font-medium text-condo-text">Espaço</label>
                        <select id="space" value={spaceId} onChange={(e) => setSpaceId(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base">
                            <option value="">Selecione um espaço</option>
                            {commonSpaces.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                    <Input id="date" label="Data" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label htmlFor="startTime" className="block text-base font-medium text-condo-text">Horário de Início</label>
                            <select
                                id="startTime"
                                value={startTime}
                                onChange={handleStartTimeChange}
                                required
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base"
                            >
                                <option value="">Selecione</option>
                                {startTimeOptions.map(time => <option key={time} value={time}>{time}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="endTime" className="block text-base font-medium text-condo-text">Horário de Término</label>
                            <select
                                id="endTime"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                required
                                disabled={!startTime}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base disabled:bg-gray-100"
                            >
                                <option value="">Selecione</option>
                                {endTimeOptions.map(time => <option key={time} value={time}>{time}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="text-right">
                        <Button type="submit">Confirmar Reserva</Button>
                    </div>
                </form>
            </Modal>

            {/* Visitor Modal */}
            <Modal isOpen={isVisitorModalOpen} onClose={() => setVisitorModalOpen(false)} title="Adicionar Visitante">
                <form onSubmit={handleVisitorSubmit} className="space-y-4">
                    <Input id="visitorName" label="Nome Completo" type="text" value={visitorName} onChange={(e) => setVisitorName(e.target.value)} required />
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label htmlFor="destinationBlock" className="block text-base font-medium text-condo-text">Bloco de Destino</label>
                            <select id="destinationBlock" value={destinationBlock} onChange={(e) => setDestinationBlock(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base">
                                {blockOptions.map(block => <option key={block} value={block}>{block}</option>)}
                            </select>
                        </div>
                         <div>
                            <label htmlFor="destinationApartment" className="block text-base font-medium text-condo-text">Apto de Destino</label>
                            <select id="destinationApartment" value={destinationApartment} onChange={(e) => setDestinationApartment(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base">
                               {apartmentOptions.map(apto => <option key={apto} value={apto}>{apto}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="text-right pt-4">
                        <Button type="submit">Adicionar Visitante</Button>
                    </div>
                </form>
            </Modal>

            {/* Reservation Detail Modal */}
            <Modal isOpen={!!selectedReservation} onClose={() => setSelectedReservation(null)} title="Detalhes da Reserva">
                {selectedReservation && (
                    <dl className="space-y-2 text-base">
                        <div className="flex justify-between">
                            <dt className="font-medium text-condo-text">Espaço</dt>
                            <dd className="text-right text-gray-800">{commonSpaces.find(s => s.id === selectedReservation.spaceId)?.name}</dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="font-medium text-condo-text">Data</dt>
                            <dd className="text-right text-gray-800">{new Date(selectedReservation.date).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}</dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="font-medium text-condo-text">Horário</dt>
                            <dd className="text-right text-gray-800">{selectedReservation.startTime} - {selectedReservation.endTime}</dd>
                        </div>
                        <div className="flex justify-between items-center">
                            <dt className="font-medium text-condo-text">Status</dt>
                            <dd>
                                <span className={`px-2 py-1 text-sm font-semibold rounded-full ${statusColorMap[selectedReservation.status]}`}>
                                    {selectedReservation.status}
                                </span>
                            </dd>
                        </div>
                    </dl>
                )}
            </Modal>

            {/* Visitor Detail Modal */}
            <Modal isOpen={!!selectedVisitor} onClose={() => setSelectedVisitor(null)} title="Detalhes do Visitante">
                {selectedVisitor && (
                     <dl className="space-y-2 text-base">
                        <div className="flex justify-between">
                            <dt className="font-medium text-condo-text">Nome</dt>
                            <dd className="text-right text-gray-800">{selectedVisitor.name}</dd>
                        </div>
                         {selectedVisitor.cpf && <div className="flex justify-between"><dt className="font-medium text-condo-text">CPF</dt><dd className="text-right text-gray-800">{selectedVisitor.cpf}</dd></div>}
                         {selectedVisitor.vehicle && <div className="flex justify-between"><dt className="font-medium text-condo-text">Veículo</dt><dd className="text-right text-gray-800">{selectedVisitor.vehicle}</dd></div>}
                         {selectedVisitor.carPlate && <div className="flex justify-between"><dt className="font-medium text-condo-text">Placa</dt><dd className="text-right text-gray-800">{selectedVisitor.carPlate}</dd></div>}
                        <div className="flex justify-between">
                            <dt className="font-medium text-condo-text">Destino</dt>
                            <dd className="text-right text-gray-800">Bloco {selectedVisitor.destinationBlock} - Apto {selectedVisitor.destinationApartment}</dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="font-medium text-condo-text">Data da Visita</dt>
                            <dd className="text-right text-gray-800">{new Date(selectedVisitor.visitDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}</dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="font-medium text-condo-text">Horário de Entrada</dt>
                            <dd className="text-right text-gray-800">{selectedVisitor.entryTime}</dd>
                        </div>
                         {selectedVisitor.exitTime && <div className="flex justify-between"><dt className="font-medium text-condo-text">Horário de Saída</dt><dd className="text-right text-gray-800">{selectedVisitor.exitTime}</dd></div>}
                         <div className="flex justify-between items-center"><dt className="font-medium text-condo-text">Status</dt><dd className="text-right font-bold text-condo-secondary">{selectedVisitor.status}</dd></div>
                    </dl>
                )}
            </Modal>
            
             {/* View Image Modal */}
            <Modal isOpen={!!selectedImage} onClose={() => setSelectedImage(null)} title={selectedImage?.title || 'Imagem'}>
                {selectedImage && (
                    <div>
                        <img src={selectedImage.imageUrl} alt={selectedImage.title} className="w-full h-auto rounded-md object-contain max-h-[70vh]" />
                        <p className="text-base text-gray-500 mt-2">Publicado em: {new Date(selectedImage.uploadedAt).toLocaleString('pt-BR')}</p>
                    </div>
                )}
            </Modal>

        </div>
    );
};

export default ResidentDashboard;