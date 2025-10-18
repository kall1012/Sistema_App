import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { User, Reservation, Announcement, ReservationStatus, CommonSpace, GalleryImage, AudioAnnouncement, Notification } from '../types';
import { api } from '../services/mockApi';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Modal } from './ui/Modal';
import TurnoverReport from './TurnoverReport';

interface ManagerDashboardProps {
  user: User;
}

type ActiveSection = 'reservations' | 'announcements' | 'managers' | 'doormen' | 'residents' | 'gallery' | 'report' | 'audio' | 'spaces';

const initialUserFormData = { name: '', email: '', apartment: '', phone: '', block: '' };
const initialDoormanFormData = { name: '', email: '', phone: '', cpf: '', address: '', password: '' };
const initialManagerFormData = { name: '', email: '', phone: '', apartment: '', block: '' };
const initialSpaceFormData = { name: '', description: '' };


// --- Icon Components (for Dashboard Cards) ---
const CalendarIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);
const MegaphoneIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.104 9.168-5.182M13 5.882V19.24" />
    </svg>
);
const ManagerIcon = ({ className }: { className?: string }) => (
     <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);
const DoormanIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);
const ResidentsIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);
const ImageIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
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
const SpacesIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-12 w-12 mx-auto text-condo-primary"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 4h5m-5 4h5m-5-12h.01M15 7h.01" />
    </svg>
);


// --- Icon Components (for Sidebar) ---
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>

// --- Dashboard Button Component ---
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
      <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">{badgeCount}</span>
    )}
    <div>
        {icon}
        <h2 className="text-2xl font-bold text-condo-dark mt-2">{title}</h2>
        <p className="text-condo-text text-base mt-2 min-h-[50px]">{description}</p>
    </div>
  </div>
);


const ManagerDashboard: React.FC<ManagerDashboardProps> = ({ user }) => {
    const [activeSection, setActiveSection] = useState<ActiveSection | null>(null);
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [residents, setResidents] = useState<User[]>([]);
    const [doormen, setDoormen] = useState<User[]>([]);
    const [managers, setManagers] = useState<User[]>([]);
    const [commonSpaces, setCommonSpaces] = useState<CommonSpace[]>([]);
    const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
    const [audioAnnouncements, setAudioAnnouncements] = useState<AudioAnnouncement[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    
    // Modals state
    const [isAnnouncementModalOpen, setAnnouncementModalOpen] = useState(false);
    const [isUserModalOpen, setUserModalOpen] = useState(false);
    const [isDoormanModalOpen, setDoormanModalOpen] = useState(false);
    const [isManagerModalOpen, setManagerModalOpen] = useState(false);
    const [isGalleryModalOpen, setGalleryModalOpen] = useState(false);
    const [isAudioModalOpen, setAudioModalOpen] = useState(false);
    const [isSpaceModalOpen, setSpaceModalOpen] = useState(false);


    // Forms state
    const [announcementTitle, setAnnouncementTitle] = useState('');
    const [announcementMessage, setAnnouncementMessage] = useState('');
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [userFormData, setUserFormData] = useState(initialUserFormData);
    const [doormanFormData, setDoormanFormData] = useState(initialDoormanFormData);
    const [managerFormData, setManagerFormData] = useState(initialManagerFormData);
    const [galleryTitle, setGalleryTitle] = useState('');
    const [galleryFile, setGalleryFile] = useState<File | null>(null);
    const [audioTitle, setAudioTitle] = useState('');
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    const [editingSpace, setEditingSpace] = useState<CommonSpace | null>(null);
    const [spaceFormData, setSpaceFormData] = useState(initialSpaceFormData);


    const mediaRecorderRef = useRef<MediaRecorder | null>(null);

    const fetchData = useCallback(async () => {
        const [res, anns, residents, doormen, managers, spaces, images, audios, notifs] = await Promise.all([
            api.getAllReservations(),
            api.getAnnouncements(),
            api.getResidents(),
            api.getDoormen(),
            api.getManagers(),
            api.getCommonSpaces(),
            api.getGalleryImages(),
            api.getAudioAnnouncements(),
            api.getNotifications(user.id),
        ]);
        setReservations(res);
        setAnnouncements(anns);
        setResidents(residents);
        setDoormen(doormen);
        setManagers(managers);
        setCommonSpaces(spaces);
        setGalleryImages(images);
        setAudioAnnouncements(audios);
        setNotifications(notifs);
    }, [user.id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);
    
     // --- Notification Counts ---
    const pendingReservationsCount = useMemo(() => {
        return reservations.filter(r => r.status === ReservationStatus.PENDING).length;
    }, [reservations]);
    
    const reportNotificationCount = useMemo(() => {
        return notifications.filter(
            n => n.message.toLowerCase().includes('anotações de turno') || n.message.toLowerCase().includes('relatório')
        ).length;
    }, [notifications]);

    const handleSectionClick = async (section: ActiveSection) => {
        if (section === 'report' && reportNotificationCount > 0) {
            const notifIds = notifications
                .filter(n => n.message.toLowerCase().includes('anotações de turno') || n.message.toLowerCase().includes('relatório'))
                .map(n => n.id);
            await api.markNotificationsAsRead(user.id, notifIds);
            fetchData();
        }
        setActiveSection(section);
    };
    
    // --- Handlers for modals and forms ---
    const handleOpenUserModal = (user: User | null = null) => {
        setEditingUser(user);
        setUserFormData(user ? { name: user.name, email: user.email, apartment: user.apartment || '', phone: user.phone || '', block: user.block || '' } : initialUserFormData);
        setUserModalOpen(true);
    };

    const handleOpenDoormanModal = (doorman: User | null = null) => {
        setEditingUser(doorman);
        setDoormanFormData(doorman ? { name: doorman.name, email: doorman.email, phone: doorman.phone || '', cpf: doorman.cpf || '', address: doorman.address || '', password: '' } : initialDoormanFormData);
        setDoormanModalOpen(true);
    };
    
    const handleOpenManagerModal = (manager: User | null = null) => {
        setEditingUser(manager);
        setManagerFormData(manager ? { name: manager.name, email: manager.email, phone: manager.phone || '', apartment: manager.apartment || '', block: manager.block || '' } : initialManagerFormData);
        setManagerModalOpen(true);
    };

    const handleReservationStatusUpdate = async (id: number, status: ReservationStatus) => {
        await api.updateReservationStatus(id, status);
        fetchData();
    };

    const handleAnnouncementSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await api.createAnnouncement({ managerId: user.id, title: announcementTitle, message: announcementMessage });
        setAnnouncementModalOpen(false);
        setAnnouncementTitle('');
        setAnnouncementMessage('');
        fetchData();
    };
    
    const handleUserFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setUserFormData(prev => ({ ...prev, [id]: value }));
    };
    
    const handleDoormanFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setDoormanFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleManagerFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setManagerFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleUserSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingUser) {
            await api.updateUser(editingUser.id, userFormData);
        } else {
            await api.createUser(userFormData);
        }
        setUserModalOpen(false);
        setEditingUser(null);
        fetchData();
    };
    
    const handleDoormanSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data: any = { ...doormanFormData };
        if (!editingUser) {
            if (!data.password) {
                alert('A senha é obrigatória para novos porteiros.');
                return;
            }
        } else {
             // If not updating password, don't send it
            if (!data.password) {
                delete data.password;
            }
        }

        if (editingUser) {
            await api.updateUser(editingUser.id, data);
        } else {
            await api.createDoorman(data);
        }
        setDoormanModalOpen(false);
        setEditingUser(null);
        fetchData();
    };
    
    const handleManagerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingUser) {
            await api.updateUser(editingUser.id, managerFormData);
        } else {
            await api.createManager(managerFormData);
        }
        setManagerModalOpen(false);
        setEditingUser(null);
        fetchData();
    };

    const handleDeleteUser = async (userId: number) => {
        if (window.confirm('Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.')) {
            await api.deleteUser(userId);
            fetchData();
        }
    };
    
    const handleGalleryFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setGalleryFile(e.target.files[0]);
        }
    };
    
    const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });

    const handleGallerySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!galleryFile || !galleryTitle) {
            alert('Por favor, selecione um arquivo e insira um título.');
            return;
        }
        const base64Image = await toBase64(galleryFile);
        await api.uploadGalleryImage({
            uploaderId: user.id,
            title: galleryTitle,
            imageUrl: base64Image
        });
        setGalleryModalOpen(false);
        setGalleryTitle('');
        setGalleryFile(null);
        fetchData();
    };

    const handleDeleteImage = async (imageId: number) => {
        if (window.confirm('Tem certeza que deseja excluir esta foto?')) {
            await api.deleteGalleryImage(imageId);
            fetchData();
        }
    };
    
    // --- AUDIO RECORDING ---
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            const audioChunks: Blob[] = [];
            mediaRecorderRef.current.ondataavailable = event => {
                audioChunks.push(event.data);
            };
            mediaRecorderRef.current.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
                setAudioBlob(audioBlob);
            };
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Não foi possível acessar o microfone. Verifique as permissões do seu navegador.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
            // Stop all media tracks to turn off the microphone light
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
            setIsRecording(false);
        }
    };

    const handleAudioSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!audioBlob || !audioTitle) {
            alert('Por favor, grave um áudio e insira um título.');
            return;
        }
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
            const base64Audio = reader.result as string;
            await api.createAudioAnnouncement({
                managerId: user.id,
                title: audioTitle,
                audioUrl: base64Audio
            });
            setAudioModalOpen(false);
            setAudioTitle('');
            setAudioBlob(null);
            fetchData();
        };
    };

    const handleDeleteAudio = async (audioId: number) => {
        if (window.confirm('Tem certeza que deseja excluir este comunicado em áudio?')) {
            await api.deleteAudioAnnouncement(audioId);
            fetchData();
        }
    };
    
    // --- SPACES HANDLERS ---
    const handleOpenSpaceModal = (space: CommonSpace | null = null) => {
        setEditingSpace(space);
        setSpaceFormData(space ? { name: space.name, description: space.description } : initialSpaceFormData);
        setSpaceModalOpen(true);
    };

    const handleSpaceFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setSpaceFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSpaceSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingSpace) {
            await api.updateCommonSpace(editingSpace.id, spaceFormData);
        } else {
            await api.createCommonSpace(spaceFormData);
        }
        setSpaceModalOpen(false);
        setEditingSpace(null);
        fetchData();
    };

    const handleDeleteSpace = async (spaceId: number) => {
        if (window.confirm('Tem certeza que deseja excluir este espaço? Esta ação não pode ser desfeita.')) {
            const result = await api.deleteCommonSpace(spaceId);
            if (result.success) {
                fetchData();
            } else {
                alert(result.error);
            }
        }
    };


    // --- Render Functions for sections ---
    
    const renderUserTable = (usersToRender: User[], onEdit: (user: User) => void) => (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Contato</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Unidade</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {usersToRender.map(u => (
                        <tr key={u.id}>
                            <td className="py-4 px-4 whitespace-nowrap font-medium text-condo-dark text-base">{u.name}</td>
                            <td className="py-4 px-4 whitespace-nowrap text-base text-gray-500">{u.email}<br />{u.phone}</td>
                            <td className="py-4 px-4 whitespace-nowrap text-base text-gray-500">{u.apartment ? `Bloco ${u.block} / Apto ${u.apartment}` : 'N/A'}</td>
                            <td className="py-4 px-4 whitespace-nowrap text-base font-medium space-x-2">
                                <Button onClick={() => onEdit(u)} variant="secondary" className="text-sm px-2 py-1">Editar</Button>
                                <Button onClick={() => handleDeleteUser(u.id)} variant="danger" className="text-sm px-2 py-1">Excluir</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
    
    const renderDoormanTable = (doormenToRender: User[]) => (
         <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Contato</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">CPF</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {doormenToRender.map(d => (
                        <tr key={d.id}>
                            <td className="py-4 px-4 whitespace-nowrap font-medium text-condo-dark text-base">{d.name}</td>
                            <td className="py-4 px-4 whitespace-nowrap text-base text-gray-500">{d.email}<br />{d.phone}</td>
                            <td className="py-4 px-4 whitespace-nowrap text-base text-gray-500">{d.cpf}</td>
                            <td className="py-4 px-4 whitespace-nowrap text-base font-medium space-x-2">
                                <Button onClick={() => handleOpenDoormanModal(d)} variant="secondary" className="text-sm px-2 py-1">Editar</Button>
                                <Button onClick={() => handleDeleteUser(d.id)} variant="danger" className="text-sm px-2 py-1">Excluir</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderReservationsSection = () => (
        <Card>
            {reservations.length > 0 ? (
                 <div className="space-y-4">
                    {reservations.map(r => {
                        const resident = residents.find(res => res.id === r.residentId);
                        const space = commonSpaces.find(s => s.id === r.spaceId);
                        return (
                             <div key={r.id} className="p-4 bg-gray-50 rounded-lg border flex justify-between items-start flex-wrap gap-4">
                                <div>
                                    <p className="font-bold text-lg text-condo-dark">{space?.name}</p>
                                    <p className="text-base text-condo-text font-semibold">{resident?.name} (Apto {resident?.block}-{resident?.apartment})</p>
                                    <p className="text-base text-gray-500">
                                        {new Date(r.date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })} | {r.startTime} - {r.endTime}
                                    </p>
                                </div>
                                {r.status === ReservationStatus.PENDING ? (
                                    <div className="flex items-center space-x-2">
                                        <Button onClick={() => handleReservationStatusUpdate(r.id, ReservationStatus.APPROVED)} variant="success" className="text-sm px-3 py-1">Aprovar</Button>
                                        <Button onClick={() => handleReservationStatusUpdate(r.id, ReservationStatus.REJECTED)} variant="danger" className="text-sm px-3 py-1">Rejeitar</Button>
                                    </div>
                                ) : (
                                    <span className={`px-2 py-1 text-sm font-semibold rounded-full ${
                                        r.status === ReservationStatus.APPROVED ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                        {r.status}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
            ) : <p className="text-condo-text text-base">Nenhuma reserva encontrada.</p>}
        </Card>
    );
    
    const renderAnnouncementsSection = () => (
        <Card>
            <div className="text-right mb-4">
                <Button onClick={() => setAnnouncementModalOpen(true)}>Novo Comunicado</Button>
            </div>
            <div className="space-y-4">
                {announcements.map(a => (
                    <div key={a.id} className="p-4 bg-gray-50 rounded-md border">
                        <h3 className="font-bold text-xl text-condo-dark">{a.title}</h3>
                        <p className="text-base text-gray-500 mb-2">
                            Enviado em: {new Date(a.sentDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}
                        </p>
                        <p className="text-condo-text text-base whitespace-pre-wrap">{a.message}</p>
                    </div>
                ))}
            </div>
        </Card>
    );
    
    const renderResidentsSection = () => (
        <Card>
            <div className="text-right mb-4">
                <Button onClick={() => handleOpenUserModal()}>Adicionar Morador</Button>
            </div>
            {renderUserTable(residents, handleOpenUserModal)}
        </Card>
    );

    const renderDoormenSection = () => (
        <Card>
            <div className="text-right mb-4">
                <Button onClick={() => handleOpenDoormanModal()}>Adicionar Porteiro</Button>
            </div>
            {renderDoormanTable(doormen)}
        </Card>
    );
    
    const renderManagersSection = () => (
        <Card>
            <div className="text-right mb-4">
                <Button onClick={() => handleOpenManagerModal()}>Adicionar Síndico</Button>
            </div>
            {renderUserTable(managers, handleOpenManagerModal)}
        </Card>
    );

    const renderGallerySection = () => (
         <Card>
            <div className="text-right mb-4">
                <Button onClick={() => setGalleryModalOpen(true)}>Adicionar Foto</Button>
            </div>
             {galleryImages.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryImages.map(image => (
                        <div key={image.id} className="group relative rounded-lg overflow-hidden">
                            <img src={image.imageUrl} alt={image.title} className="w-full h-40 object-cover" />
                            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-between p-2 transition-opacity opacity-0 group-hover:opacity-100">
                                <p className="text-white text-base font-semibold">{image.title}</p>
                                 <Button onClick={() => handleDeleteImage(image.id)} variant="danger" className="text-sm px-2 py-1 self-end">Excluir</Button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-condo-text text-center py-8 text-base">Nenhuma foto na galeria ainda.</p>
            )}
        </Card>
    );
    
    const renderReportSection = () => (
        <TurnoverReport user={user} />
    );
    
    const renderAudioSection = () => (
        <Card>
            <div className="text-right mb-4">
                <Button onClick={() => setAudioModalOpen(true)}>Novo Comunicado de Áudio</Button>
            </div>
             {audioAnnouncements.length > 0 ? (
                <div className="space-y-4">
                    {audioAnnouncements.map(audio => (
                        <div key={audio.id} className="p-4 bg-gray-50 rounded-md border flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-xl text-condo-dark">{audio.title}</h3>
                                <p className="text-base text-gray-500 mb-2">
                                    Enviado em: {new Date(audio.sentDate).toLocaleString('pt-BR')}
                                </p>
                                <audio controls src={audio.audioUrl} className="w-full max-w-sm">
                                    Seu navegador não suporta o elemento de áudio.
                                </audio>
                            </div>
                             <Button onClick={() => handleDeleteAudio(audio.id)} variant="danger" className="text-sm px-2 py-1">Excluir</Button>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-condo-text text-center py-8 text-base">Nenhum comunicado em áudio foi enviado ainda.</p>
            )}
        </Card>
    );

    const renderSpacesSection = () => (
        <Card>
            <div className="text-right mb-4">
                <Button onClick={() => handleOpenSpaceModal()}>Adicionar Espaço</Button>
            </div>
            <div className="space-y-4">
                {commonSpaces.map(space => (
                    <div key={space.id} className="p-4 bg-gray-50 rounded-md border flex justify-between items-center flex-wrap gap-2">
                        <div>
                            <h3 className="font-bold text-xl text-condo-dark">{space.name}</h3>
                            <p className="text-condo-text text-base">{space.description}</p>
                        </div>
                        <div className="space-x-2 flex-shrink-0">
                            <Button onClick={() => handleOpenSpaceModal(space)} variant="secondary" className="text-sm px-2 py-1">Editar</Button>
                            <Button onClick={() => handleDeleteSpace(space.id)} variant="danger" className="text-sm px-2 py-1">Excluir</Button>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
    
    const renderActiveSection = () => {
        switch (activeSection) {
            case 'reservations': return renderReservationsSection();
            case 'announcements': return renderAnnouncementsSection();
            case 'residents': return renderResidentsSection();
            case 'doormen': return renderDoormenSection();
            case 'managers': return renderManagersSection();
            case 'gallery': return renderGallerySection();
            case 'report': return renderReportSection();
            case 'audio': return renderAudioSection();
            case 'spaces': return renderSpacesSection();
            default: return null;
        }
    };
    
    const renderDashboardView = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <DashboardButton 
                title="Reservas"
                description="Aprovar ou rejeitar solicitações de reserva."
                icon={<CalendarIcon />}
                onClick={() => setActiveSection('reservations')}
                badgeCount={pendingReservationsCount}
            />
            <DashboardButton 
                title="Espaços Comuns"
                description="Adicione, edite e remova espaços para reserva."
                icon={<SpacesIcon />}
                onClick={() => setActiveSection('spaces')}
            />
            <DashboardButton 
                title="Comunicados"
                description="Enviar comunicados para moradores e porteiros."
                icon={<MegaphoneIcon />}
                onClick={() => setActiveSection('announcements')}
            />
            <DashboardButton 
                title="Áudio Comunicados"
                description="Grave e envie comunicados em áudio."
                icon={<AudioIcon />}
                onClick={() => setActiveSection('audio')}
            />
            <DashboardButton 
                title="Síndicos"
                description="Gerenciar os síndicos do condomínio."
                icon={<ManagerIcon />}
                onClick={() => setActiveSection('managers')}
            />
            <DashboardButton 
                title="Porteiros"
                description="Gerenciar os porteiros do condomínio."
                icon={<DoormanIcon />}
                onClick={() => setActiveSection('doormen')}
            />
            <DashboardButton 
                title="Moradores"
                description="Gerenciar os moradores do condomínio."
                icon={<ResidentsIcon />}
                onClick={() => setActiveSection('residents')}
            />
            <DashboardButton 
                title="Galeria"
                description="Adicionar e remover fotos da galeria."
                icon={<ImageIcon />}
                onClick={() => setActiveSection('gallery')}
            />
            <DashboardButton 
                title="Relatório de Atividades"
                description="Veja e imprima os logs de atividade."
                icon={<ReportIcon />}
                onClick={() => handleSectionClick('report')}
                badgeCount={reportNotificationCount}
            />
        </div>
    );
    
    const sectionTitles: Record<ActiveSection, string> = {
        reservations: 'Gerenciar Reservas',
        announcements: 'Gerenciar Comunicados',
        residents: 'Gerenciar Moradores',
        doormen: 'Gerenciar Porteiros',
        managers: 'Gerenciar Síndicos',
        gallery: 'Gerenciar Galeria',
        report: 'Relatório de Atividades',
        audio: 'Comunicados por Áudio',
        spaces: 'Gerenciar Espaços Comuns',
    };
    
    const menuItems: {
        id: ActiveSection;
        title: string;
        icon: React.FC<{ className?: string }>;
        badgeCount?: number;
    }[] = useMemo(() => [
        { id: 'reservations', title: 'Reservas', icon: CalendarIcon, badgeCount: pendingReservationsCount },
        { id: 'spaces', title: 'Espaços Comuns', icon: SpacesIcon },
        { id: 'announcements', title: 'Comunicados', icon: MegaphoneIcon },
        { id: 'audio', title: 'Áudio Comunicados', icon: AudioIcon },
        { id: 'managers', title: 'Síndicos', icon: ManagerIcon },
        { id: 'doormen', title: 'Porteiros', icon: DoormanIcon },
        { id: 'residents', title: 'Moradores', icon: ResidentsIcon },
        { id: 'gallery', title: 'Galeria', icon: ImageIcon },
        { id: 'report', title: 'Relatório de Atividades', icon: ReportIcon, badgeCount: reportNotificationCount },
    ], [pendingReservationsCount, reportNotificationCount]);

    return (
        <div className="flex gap-6">
            {/* Sidebar */}
            <nav className="w-64 bg-white rounded-lg shadow-md p-4 flex-shrink-0 hidden md:block">
                <ul className="space-y-2">
                     <li>
                        <button
                            onClick={() => setActiveSection(null)}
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
                        {activeSection ? sectionTitles[activeSection] : 'Painel do Síndico'}
                    </h1>
                    {activeSection && (
                        <Button onClick={() => setActiveSection(null)} variant="secondary">Voltar</Button>
                    )}
                </div>
                
                {activeSection === null ? renderDashboardView() : renderActiveSection()}
            </div>

            {/* Modals are here */}
            
             <Modal isOpen={isAnnouncementModalOpen} onClose={() => setAnnouncementModalOpen(false)} title="Novo Comunicado">
                <form onSubmit={handleAnnouncementSubmit} className="space-y-4">
                    <Input id="title" label="Título" type="text" value={announcementTitle} onChange={e => setAnnouncementTitle(e.target.value)} required />
                    <div>
                        <label htmlFor="message" className="block text-base font-medium text-condo-text">Mensagem</label>
                        <textarea id="message" value={announcementMessage} onChange={e => setAnnouncementMessage(e.target.value)} required rows={5} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base"></textarea>
                    </div>
                    <div className="text-right">
                        <Button type="submit">Enviar Comunicado</Button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isUserModalOpen} onClose={() => setUserModalOpen(false)} title={editingUser ? 'Editar Morador' : 'Adicionar Morador'}>
                <form onSubmit={handleUserSubmit} className="space-y-4">
                    <Input id="name" label="Nome Completo" type="text" value={userFormData.name} onChange={handleUserFormChange} required />
                    <Input id="email" label="E-mail" type="email" value={userFormData.email} onChange={handleUserFormChange} required />
                    <Input id="phone" label="Telefone" type="tel" value={userFormData.phone} onChange={handleUserFormChange} />
                    <div className="grid grid-cols-2 gap-4">
                        <Input id="block" label="Bloco" type="text" value={userFormData.block} onChange={handleUserFormChange} />
                        <Input id="apartment" label="Apartamento" type="text" value={userFormData.apartment} onChange={handleUserFormChange} />
                    </div>
                    <div className="text-right pt-2">
                        <Button type="submit">{editingUser ? 'Salvar Alterações' : 'Adicionar Morador'}</Button>
                    </div>
                </form>
            </Modal>

             <Modal isOpen={isDoormanModalOpen} onClose={() => setDoormanModalOpen(false)} title={editingUser ? 'Editar Porteiro' : 'Adicionar Porteiro'}>
                <form onSubmit={handleDoormanSubmit} className="space-y-4">
                    <Input id="name" label="Nome Completo" type="text" value={doormanFormData.name} onChange={handleDoormanFormChange} required />
                    <Input id="email" label="E-mail" type="email" value={doormanFormData.email} onChange={handleDoormanFormChange} required />
                    <Input id="phone" label="Telefone" type="tel" value={doormanFormData.phone} onChange={handleDoormanFormChange} />
                    <Input id="cpf" label="CPF" type="text" value={doormanFormData.cpf} onChange={handleDoormanFormChange} />
                    <Input id="address" label="Endereço" type="text" value={doormanFormData.address} onChange={handleDoormanFormChange} />
                     <Input id="password" label={`Senha ${editingUser ? '(deixe em branco para não alterar)' : ''}`} type="password" value={doormanFormData.password} onChange={handleDoormanFormChange} required={!editingUser}/>
                    <div className="text-right pt-2">
                        <Button type="submit">{editingUser ? 'Salvar Alterações' : 'Adicionar Porteiro'}</Button>
                    </div>
                </form>
            </Modal>
            
            <Modal isOpen={isManagerModalOpen} onClose={() => setManagerModalOpen(false)} title={editingUser ? 'Editar Síndico' : 'Adicionar Síndico'}>
                <form onSubmit={handleManagerSubmit} className="space-y-4">
                    <Input id="name" label="Nome Completo" type="text" value={managerFormData.name} onChange={handleManagerFormChange} required />
                    <Input id="email" label="E-mail" type="email" value={managerFormData.email} onChange={handleManagerFormChange} required />
                    <Input id="phone" label="Telefone" type="tel" value={managerFormData.phone} onChange={handleManagerFormChange} />
                    <div className="grid grid-cols-2 gap-4">
                        <Input id="block" label="Bloco" type="text" value={managerFormData.block} onChange={handleManagerFormChange} />
                        <Input id="apartment" label="Apartamento" type="text" value={managerFormData.apartment} onChange={handleManagerFormChange} />
                    </div>
                    <div className="text-right pt-2">
                        <Button type="submit">{editingUser ? 'Salvar Alterações' : 'Adicionar Síndico'}</Button>
                    </div>
                </form>
            </Modal>
            
            <Modal isOpen={isGalleryModalOpen} onClose={() => setGalleryModalOpen(false)} title="Adicionar Foto à Galeria">
                <form onSubmit={handleGallerySubmit} className="space-y-4">
                    <Input id="galleryTitle" label="Título da Foto" type="text" value={galleryTitle} onChange={e => setGalleryTitle(e.target.value)} required />
                    <div>
                        <label htmlFor="galleryFile" className="block text-base font-medium text-condo-text">Arquivo de Imagem</label>
                        <input id="galleryFile" type="file" accept="image/*" onChange={handleGalleryFileChange} required className="mt-1 block w-full text-base text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-condo-light file:text-condo-primary hover:file:bg-blue-200"/>
                    </div>
                    <div className="text-right">
                        <Button type="submit">Enviar Foto</Button>
                    </div>
                </form>
            </Modal>

             <Modal isOpen={isAudioModalOpen} onClose={() => setAudioModalOpen(false)} title="Novo Comunicado de Áudio">
                <form onSubmit={handleAudioSubmit} className="space-y-4">
                    <Input id="audioTitle" label="Título do Comunicado" type="text" value={audioTitle} onChange={e => setAudioTitle(e.target.value)} required />
                    <div className="text-center p-4 border-2 border-dashed rounded-lg">
                        {isRecording ? (
                            <div className="space-y-2">
                                <p className="text-condo-text text-base">Gravando...</p>
                                <div className="flex items-center justify-center space-x-2">
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                    </span>
                                    <span className="text-base">Microfone ativo</span>
                                </div>
                            </div>
                        ) : (
                            <p className="text-condo-text text-base">{audioBlob ? 'Áudio gravado. Pronto para enviar.' : 'Clique em "Gravar" para começar.'}</p>
                        )}
                        
                        {audioBlob && !isRecording && (
                            <div className="mt-4">
                               <audio controls src={URL.createObjectURL(audioBlob)} className="w-full"></audio>
                            </div>
                        )}
                    </div>
                     <div className="flex justify-center gap-4 pt-2">
                        {!isRecording ? (
                             <Button type="button" onClick={startRecording} disabled={!!audioBlob} className="bg-green-600 hover:bg-green-700">
                                Gravar
                            </Button>
                        ) : (
                             <Button type="button" onClick={stopRecording} variant="danger">
                                Parar
                            </Button>
                        )}
                         <Button type="button" variant="secondary" onClick={() => setAudioBlob(null)} disabled={!audioBlob || isRecording}>
                            Gravar Novamente
                        </Button>
                    </div>
                    <div className="text-right pt-4 border-t">
                        <Button type="submit" disabled={!audioBlob || isRecording}>Enviar Comunicado</Button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isSpaceModalOpen} onClose={() => setSpaceModalOpen(false)} title={editingSpace ? 'Editar Espaço Comum' : 'Adicionar Espaço Comum'}>
                <form onSubmit={handleSpaceSubmit} className="space-y-4">
                    <Input id="name" label="Nome do Espaço" type="text" value={spaceFormData.name} onChange={handleSpaceFormChange} required />
                    <div>
                        <label htmlFor="description" className="block text-base font-medium text-condo-text">Descrição</label>
                        <textarea id="description" value={spaceFormData.description} onChange={handleSpaceFormChange} required rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-condo-secondary focus:border-condo-secondary sm:text-base"></textarea>
                    </div>
                    <div className="text-right pt-2">
                        <Button type="submit">{editingSpace ? 'Salvar Alterações' : 'Adicionar Espaço'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ManagerDashboard;