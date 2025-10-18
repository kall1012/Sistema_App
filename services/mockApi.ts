import { User, UserRole, CommonSpace, Reservation, ReservationStatus, Visitor, VisitorStatus, Announcement, Notification, GalleryImage, ActivityLog, ActivityType, AudioAnnouncement } from '../types';

// --- MOCK DATABASE ---
let users: User[] = [
  { id: 1, name: 'Ana Silva', email: 'morador@condo.com', password: '123', role: UserRole.RESIDENT, apartment: '101', block: 'A', phone: '(11) 98765-4321', isConfirmed: true },
  { id: 2, name: 'Carlos Souza', email: 'sindico@condo.com', password: '123', role: UserRole.MANAGER, apartment: 'PH-1', block: 'C', phone: '(11) 91234-5678', isConfirmed: true },
  { id: 3, name: 'José Lima', email: 'porteiro@condo.com', password: '123', role: UserRole.DOORMAN, apartment: 'Portaria', isConfirmed: true, phone: '(11) 99999-1111', cpf: '123.123.123-12', address: 'Rua da Portaria, 100' },
  { id: 4, name: 'Mariana Costa', email: 'morador2@condo.com', password: '123', role: UserRole.RESIDENT, apartment: '202', block: 'B', phone: '(11) 95555-4444', isConfirmed: true },
  { id: 5, name: 'Ricardo Alves', email: 'porteiro2@condo.com', password: '123', role: UserRole.DOORMAN, apartment: 'Portaria', isConfirmed: true, phone: '(11) 98888-2222', cpf: '456.456.456-45', address: 'Av. Principal, 500' },
];

let commonSpaces: CommonSpace[] = [
  { id: 1, name: 'Salão de Festas', description: 'Espaço para eventos e festas.' },
  { id: 2, name: 'Churrasqueira', description: 'Área gourmet com churrasqueira.' },
  { id: 3, name: 'Quadra Poliesportiva', description: 'Quadra para prática de esportes.' },
];

let reservations: Reservation[] = [
  { id: 1, spaceId: 1, residentId: 1, date: '2024-08-15', startTime: '19:00', endTime: '22:00', status: ReservationStatus.APPROVED },
  { id: 2, spaceId: 2, residentId: 4, date: '2024-08-20', startTime: '12:00', endTime: '16:00', status: ReservationStatus.PENDING },
  // Simulated future dates for Party Room (spaceId: 1)
  { id: 3, spaceId: 1, residentId: 4, date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], startTime: '18:00', endTime: '23:00', status: ReservationStatus.APPROVED },
  { id: 4, spaceId: 1, residentId: 1, date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], startTime: '14:00', endTime: '20:00', status: ReservationStatus.APPROVED },
  { id: 5, spaceId: 1, residentId: 4, date: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], startTime: '19:00', endTime: '22:00', status: ReservationStatus.APPROVED },
];

let visitors: Visitor[] = [
  { id: 1, residentId: 1, name: 'João Pereira', cpf: '111.222.333-44', vehicle: 'Honda Civic', carPlate: 'ABC-1234', visitDate: new Date().toISOString().split('T')[0], entryTime: '14:00', status: VisitorStatus.AUTHORIZED, destinationBlock: 'A', destinationApartment: '101' },
  { id: 2, residentId: 4, name: 'Clara Nunes', visitDate: new Date().toISOString().split('T')[0], entryTime: '10:00', exitTime: '11:30', status: VisitorStatus.CHECKED_OUT, destinationBlock: 'B', destinationApartment: '202' },
  { id: 3, residentId: 1, name: 'Marcos Andrade', cpf: '999.888.777-66', visitDate: new Date().toISOString().split('T')[0], entryTime: '09:30', status: VisitorStatus.CHECKED_IN, destinationBlock: 'A', destinationApartment: '101' },
  { id: 4, residentId: 4, name: 'Lúcia Ferreira', vehicle: 'Fiat Argo', carPlate: 'XYZ-9876', visitDate: new Date().toISOString().split('T')[0], entryTime: '11:00', status: VisitorStatus.AUTHORIZED, destinationBlock: 'B', destinationApartment: '202' },
  { id: 5, residentId: 1, name: 'Pedro Martins (iFood)', visitDate: new Date().toISOString().split('T')[0], entryTime: '20:00', status: VisitorStatus.AUTHORIZED, destinationBlock: 'A', destinationApartment: '101' },
];

let announcements: Announcement[] = [
  { id: 1, managerId: 2, title: 'Manutenção da Piscina', message: 'A piscina estará em manutenção entre os dias 25 e 26 de Agosto.', sentDate: '2024-08-10' },
  { id: 2, managerId: 2, title: 'Assembleia Geral Ordinária', message: 'Convocamos todos os moradores para a assembleia geral no dia 05/09 às 19h no Salão de Festas.', sentDate: '2024-08-20' },
  { id: 3, managerId: 2, title: 'Dedetização das Áreas Comuns', message: 'A dedetização será realizada no dia 30/08. Mantenham animais de estimação em local seguro.', sentDate: '2024-08-22' },
  { id: 4, managerId: 2, title: 'Regras para Descarte de Lixo', message: 'Lembramos que o lixo orgânico e o reciclável devem ser descartados nos contentores corretos. O descarte de entulho é proibido.', sentDate: '2024-08-25' },
  { id: 5, managerId: 2, title: 'Interrupção no Fornecimento de Água', message: 'Haverá uma interrupção no fornecimento de água na próxima sexta-feira (30/08) das 09h às 12h para manutenção na caixa d\'água principal.', sentDate: '2024-08-26' },
];

let notifications: Notification[] = [];
let nextNotificationId = 1;

let galleryImages: GalleryImage[] = [];
let nextImageId = 1;

let audioAnnouncements: AudioAnnouncement[] = [
  {
    id: 1,
    managerId: 2,
    title: 'Lembrete de Manutenção do Elevador',
    audioUrl: 'data:audio/wav;base64,UklGRjIAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSQAAAAA//8DA/7/CgD6/woA+v8HA///BgD+/wYA//8CAP3/AgD7/wIA/f8CAP3/AgD9/wMA/P8DAPv/AwD7/wQA+/8EAPv/BABh/wEAcf8BACL/AQA9/wEAcP8BAEf/AQBW/wEAVf8BAFf/AQBP/wEAVP8BAEz/AQBU/wEASv8BAFP/AQBK/wEAUv8BAEj/AQBS/wEASf8BAEn/AQBG/wEASf8BAEb/AQBG/wEASf8BAET/AQBG/wEASP8BAEb/AQBE/wEASv8BAET/AQBF/wEASv8BAEP/AQBF/wEASv8BAEP/AQBG/wEASP8BAET/AQBF/wEASP8BAET/AQBG/wEASP8BAET/AQBG/wEASP8BAET/AQBG/wEASP8BAET/AQBG/wEASP8BAET/AQBF/wEASP8BAET/AQBG/wEASP8BAEP/AQBF/wEASP8BAEP/AQBF/wEASv8BAEP/AQBF/wEASv8BAET/AQBF/wEASv8BAET/AQBG/wEASf8BAEb/AQBF/wEASf8BAEb/AQBG/wEASf8BAEb/AQBG/wEASf8BAEb/AQBG/wEASv8BAEj/AQBG/wEASv8BAEf/AQBG/wEAUv8BAEf/AQBI/wEAUv8BAEj/AQBI/wEAUv8BAEn/AQBI/wEAUv8BAEn/AQBJ/wEAU/8BAEn/AQBJ/wEAVP8BAEn/AQBJ/wEAVP8BAEo/AQBJ/wEAVP8BAEo/AQBK/wEAVP8BAEr/AQBL/wEAVf8BAEv/AQBL/wEAVv8BAEz/AQBL/wEAVv8BANT/AADZ/wAA5P8AAOr/AADp/wAA6f8AAOb/AADf/wAA2P8AANL/AADL/wAAwv8AAL//AAC1/wAAs/8AALH/AACv/wAAq/8AAKr/AACl/wAAoP8AAJ//AACb/wAAif8AAIb/AACL/wAAl/8AAJv/AACd/wAAof8AAKX/AACl/wAApv8AAKf/AACm/wAAm/8AAJr/AACb/wAAkv8AAJD/AACP/wAAlv8AAJL/AACP/wAAlv8AAJP/AACP/wAAl/8AAJP/AACR/wAAmP8AAJP/AACR/wAAmP8AAJP/AACR/wAAmf8AAJP/AACR/wAAmf8AAJP/AACR/wAAmv8AAJP/AACR/wAAm/8AAJP/AACS/wAAnP8AAJP/AACR/wAAnP8AAJP/AACS/wAAnf8AAJP/AACS/wAAng==', // A short beep sound for testing
    sentDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
  }
];
let nextAudioAnnouncementId = 2;

let activityLogs: ActivityLog[] = [];
let nextActivityLogId = 1;
// --- END MOCK DATABASE ---

// --- Activity Logger ---
const addActivityLog = (type: ActivityType, description: string, userName?: string) => {
    activityLogs.push({
        id: nextActivityLogId++,
        timestamp: new Date().toISOString(),
        type,
        description,
        userName: userName || 'Sistema',
    });
};

// Helper to create notifications for specific user roles
const createNotificationForRoles = (message: string, userRoles: UserRole[]) => {
    const targetUsers = users.filter(u => userRoles.includes(u.role));
    targetUsers.forEach(user => {
        notifications.push({
            id: nextNotificationId++,
            userId: user.id,
            message,
            read: false,
            createdAt: new Date(),
        });
    });
};

// Helper to create notifications for specific user IDs
const createNotificationForUsers = (message: string, userIds: number[]) => {
    const targetUsers = users.filter(u => userIds.includes(u.id));
    targetUsers.forEach(user => {
        notifications.push({
            id: nextNotificationId++,
            userId: user.id,
            message,
            read: false,
            createdAt: new Date(),
        });
    });
};

export const api = {
  login: async (email: string, pass: string): Promise<{ user: User | null; error?: 'invalid' | 'unconfirmed' }> => {
    await new Promise(res => setTimeout(res, 500)); // Simulate network delay
    const user = users.find(u => u.email === email && u.password === pass);
    if (!user) {
        return { user: null, error: 'invalid' };
    }
    if (!user.isConfirmed) {
        return { user: null, error: 'unconfirmed' };
    }
    return { user };
  },

  register: async (userData: {name: string; email: string; password: string; role: UserRole}): Promise<boolean> => {
    await new Promise(res => setTimeout(res, 500)); // Simulate network delay
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
        return false; // Email already exists
    }
    
    const confirmationCode = String(Math.floor(100000 + Math.random() * 900000));
    console.log(`CÓDIGO DE CONFIRMAÇÃO PARA ${userData.email}: ${confirmationCode}`);

    const newUser: User = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role,
        isConfirmed: false,
        confirmationCode,
    };
    users.push(newUser);
    return true;
  },
  
  confirmAccount: async (email: string, code: string): Promise<User | null> => {
    await new Promise(res => setTimeout(res, 500));
    const userIndex = users.findIndex(u => u.email === email && u.confirmationCode === code);
    if (userIndex > -1) {
        users[userIndex].isConfirmed = true;
        delete users[userIndex].confirmationCode;
        const confirmedUser = users[userIndex];
        addActivityLog(ActivityType.USER_CREATED, `Usuário ${confirmedUser.name} (${confirmedUser.role}) confirmou a conta.`, confirmedUser.name);
        return confirmedUser;
    }
    return null;
  },
  
  // --- USER MANAGEMENT (for Manager) ---
  getResidents: async (): Promise<User[]> => {
    return Promise.resolve(users.filter(u => u.role === UserRole.RESIDENT));
  },
  
  getDoormen: async (): Promise<User[]> => {
    return Promise.resolve(users.filter(u => u.role === UserRole.DOORMAN));
  },

  getManagers: async (): Promise<User[]> => {
    return Promise.resolve(users.filter(u => u.role === UserRole.MANAGER));
  },

  createUser: async (userData: Omit<User, 'id' | 'role' | 'isConfirmed' | 'confirmationCode' | 'password'>): Promise<User> => {
      const newUser: User = {
          id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
          name: userData.name,
          email: userData.email,
          password: Math.random().toString(36).slice(-8), // Create a random password since it's not in the form
          apartment: userData.apartment,
          phone: userData.phone,
          block: userData.block,
          role: UserRole.RESIDENT,
          isConfirmed: true, // Manager creates confirmed users
      };
      users.push(newUser);
      addActivityLog(ActivityType.USER_CREATED, `Morador ${newUser.name} (Apto ${newUser.block}-${newUser.apartment}) foi criado.`, 'Síndico');
      return Promise.resolve(newUser);
  },
  
   createDoorman: async (doormanData: Pick<User, 'name' | 'email' | 'phone' | 'cpf' | 'address'> & { password?: string }): Promise<User> => {
        const newUser: User = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            name: doormanData.name,
            email: doormanData.email,
            password: doormanData.password,
            phone: doormanData.phone,
            cpf: doormanData.cpf,
            address: doormanData.address,
            role: UserRole.DOORMAN,
            isConfirmed: true, // Manager creates confirmed users
        };
        users.push(newUser);
        addActivityLog(ActivityType.USER_CREATED, `Porteiro ${newUser.name} foi criado.`, 'Síndico');
        return Promise.resolve(newUser);
    },

    createManager: async (managerData: Omit<User, 'id' | 'role' | 'isConfirmed' | 'confirmationCode' | 'password' | 'cpf' | 'address'>): Promise<User> => {
        const newUser: User = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            name: managerData.name,
            email: managerData.email,
            password: Math.random().toString(36).slice(-8),
            phone: managerData.phone,
            apartment: managerData.apartment,
            block: managerData.block,
            role: UserRole.MANAGER,
            isConfirmed: true,
        };
        users.push(newUser);
        addActivityLog(ActivityType.USER_CREATED, `Síndico ${newUser.name} foi criado.`, 'Síndico');
        return Promise.resolve(newUser);
    },

  updateUser: async (userId: number, userData: Partial<Pick<User, 'name' | 'email' | 'apartment' | 'phone' | 'block' | 'cpf' | 'address' | 'password'>>): Promise<User | null> => {
      const userIndex = users.findIndex(u => u.id === userId);
      if (userIndex === -1) {
          return Promise.resolve(null);
      }
      const oldUser = users[userIndex];
      users[userIndex] = { ...users[userIndex], ...userData };
      addActivityLog(ActivityType.USER_UPDATED, `Dados do usuário ${oldUser.name} (${oldUser.role}) foram atualizados.`, 'Síndico');
      return Promise.resolve(users[userIndex]);
  },

  deleteUser: async (userId: number): Promise<boolean> => {
      const initialLength = users.length;
      const userToDelete = users.find(u => u.id === userId);
      users = users.filter(u => u.id !== userId);
      const success = users.length < initialLength;
      if (success && userToDelete) {
          addActivityLog(ActivityType.USER_DELETED, `Usuário ${userToDelete.name} (${userToDelete.role}) foi excluído.`, 'Síndico');
      }
      return Promise.resolve(success);
  },
  // --- END USER MANAGEMENT ---

  getCommonSpaces: async (): Promise<CommonSpace[]> => Promise.resolve(commonSpaces),

  createCommonSpace: async (data: { name: string; description: string; }): Promise<CommonSpace> => {
    const newSpace: CommonSpace = {
      id: commonSpaces.length > 0 ? Math.max(...commonSpaces.map(s => s.id)) + 1 : 1,
      name: data.name,
      description: data.description,
    };
    commonSpaces.push(newSpace);
    addActivityLog(ActivityType.SPACE_CREATED, `Novo espaço comum "${newSpace.name}" foi criado.`, 'Síndico');
    return Promise.resolve(newSpace);
  },

  updateCommonSpace: async (spaceId: number, data: { name: string; description: string; }): Promise<CommonSpace | null> => {
    const spaceIndex = commonSpaces.findIndex(s => s.id === spaceId);
    if (spaceIndex === -1) {
      return Promise.resolve(null);
    }
    commonSpaces[spaceIndex] = { ...commonSpaces[spaceIndex], ...data };
    addActivityLog(ActivityType.SPACE_UPDATED, `Espaço comum "${data.name}" foi atualizado.`, 'Síndico');
    return Promise.resolve(commonSpaces[spaceIndex]);
  },

  deleteCommonSpace: async (spaceId: number): Promise<{ success: boolean; error?: string }> => {
    const isSpaceInUse = reservations.some(r => r.spaceId === spaceId);
    if (isSpaceInUse) {
      return Promise.resolve({ success: false, error: 'Este espaço não pode ser excluído pois possui reservas associadas.' });
    }
    
    const initialLength = commonSpaces.length;
    const spaceToDelete = commonSpaces.find(s => s.id === spaceId);
    commonSpaces = commonSpaces.filter(s => s.id !== spaceId);
    const success = commonSpaces.length < initialLength;
    if (success && spaceToDelete) {
      addActivityLog(ActivityType.SPACE_DELETED, `Espaço comum "${spaceToDelete.name}" foi excluído.`, 'Síndico');
    }
    return Promise.resolve({ success });
  },

  getReservationsByResident: async (residentId: number): Promise<Reservation[]> => {
    return Promise.resolve(reservations.filter(r => r.residentId === residentId));
  },
  
  getAllReservations: async (): Promise<Reservation[]> => Promise.resolve(reservations),

  getApprovedPartyRoomReservations: async (): Promise<Reservation[]> => {
    const partyRoomSpace = commonSpaces.find(s => s.name === 'Salão de Festas');
    if (!partyRoomSpace) {
        return Promise.resolve([]);
    }
    const approvedReservations = reservations.filter(
        r => r.spaceId === partyRoomSpace.id && r.status === ReservationStatus.APPROVED
    );
    return Promise.resolve(approvedReservations);
  },

  createReservation: async (reservationData: Omit<Reservation, 'id' | 'status'>): Promise<Reservation> => {
    const newReservation: Reservation = {
        ...reservationData,
        id: reservations.length + 1,
        status: ReservationStatus.PENDING,
    };
    reservations.push(newReservation);
    const space = commonSpaces.find(s => s.id === reservationData.spaceId);
    const resident = users.find(u => u.id === reservationData.residentId);
    createNotificationForRoles(
        `Nova reserva para ${space?.name} por ${resident?.name} (${resident?.apartment}).`,
        [UserRole.MANAGER, UserRole.DOORMAN]
    );
    addActivityLog(ActivityType.RESERVATION_CREATED, `Reserva para ${space?.name} solicitada por ${resident?.name} (Apto ${resident?.block}-${resident?.apartment}).`, resident?.name);
    return Promise.resolve(newReservation);
  },

  updateReservationStatus: async (reservationId: number, status: ReservationStatus): Promise<Reservation> => {
    reservations = reservations.map(r => r.id === reservationId ? { ...r, status } : r);
    const updatedReservation = reservations.find(r => r.id === reservationId)!;
    const space = commonSpaces.find(s => s.id === updatedReservation.spaceId);
    const resident = users.find(u => u.id === updatedReservation.residentId);
    
    createNotificationForUsers(
        `Sua reserva para ${space?.name} em ${new Date(updatedReservation.date).toLocaleDateString('pt-BR', {timeZone: 'UTC'})} foi ${status.toLowerCase()}.`,
        [updatedReservation.residentId]
    );

    if (status === ReservationStatus.APPROVED) {
        createNotificationForRoles(
            `Reserva de ${space?.name} para ${resident?.name} no dia ${new Date(updatedReservation.date).toLocaleDateString('pt-BR', {timeZone: 'UTC'})} foi APROVADA.`,
            [UserRole.DOORMAN]
        );
    }
    addActivityLog(ActivityType.RESERVATION_STATUS_CHANGED, `Reserva de ${space?.name} para ${resident?.name} teve o status alterado para ${status}.`, 'Síndico');
    return Promise.resolve(updatedReservation);
  },

  getVisitorsByResident: async (residentId: number): Promise<Visitor[]> => {
    return Promise.resolve(visitors.filter(v => v.residentId === residentId));
  },

  getTodaysVisitors: async (): Promise<Visitor[]> => {
    const today = new Date().toISOString().split('T')[0];
    return Promise.resolve(visitors.filter(v => v.visitDate === today));
  },
  
  createVisitor: async (visitorData: Omit<Visitor, 'id' | 'status' | 'exitTime'>): Promise<Visitor> => {
    const newVisitor: Visitor = {
        ...visitorData,
        id: visitors.length > 0 ? Math.max(...visitors.map(v => v.id)) + 1 : 1,
        status: VisitorStatus.AUTHORIZED,
    };
    visitors.push(newVisitor);
    const resident = users.find(u => u.id === visitorData.residentId);
    createNotificationForRoles(
        `Visitante (${newVisitor.name}) autorizado para ${resident?.name}. Destino: Bloco ${newVisitor.destinationBlock} / Apto ${newVisitor.destinationApartment}.`,
        [UserRole.MANAGER, UserRole.DOORMAN]
    );
    addActivityLog(ActivityType.VISITOR_AUTHORIZED, `Visitante ${newVisitor.name} autorizado para ${resident?.name} (Apto ${resident?.block}-${resident?.apartment}).`, resident?.name);
    return Promise.resolve(newVisitor);
  },

  deleteVisitor: async (visitorId: number): Promise<boolean> => {
    const initialLength = visitors.length;
    visitors = visitors.filter(v => v.id !== visitorId);
    return Promise.resolve(visitors.length < initialLength);
  },

  updateVisitorStatus: async (visitorId: number, status: VisitorStatus): Promise<Visitor> => {
    let updatedVisitor: Visitor | null = null;
    visitors = visitors.map(v => {
        if (v.id === visitorId) {
            const visitorWithNewStatus = { ...v, status };
            if (status === VisitorStatus.CHECKED_OUT) {
                visitorWithNewStatus.exitTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit'});
            }
            updatedVisitor = visitorWithNewStatus;
            return visitorWithNewStatus;
        }
        return v;
    });

    if (updatedVisitor) {
        addActivityLog(ActivityType.VISITOR_STATUS_CHANGED, `Status do visitante ${updatedVisitor.name} alterado para ${status}.`, 'Portaria');
    }

    return Promise.resolve(updatedVisitor!);
  },
  
  getAnnouncements: async (): Promise<Announcement[]> => Promise.resolve(announcements),

  createAnnouncement: async (announcementData: Omit<Announcement, 'id' | 'sentDate'>): Promise<Announcement> => {
    const newAnnouncement: Announcement = {
        ...announcementData,
        id: announcements.length + 1,
        sentDate: new Date().toISOString().split('T')[0],
    };
    announcements.push(newAnnouncement);
    createNotificationForRoles(
        `Novo comunicado do síndico: "${newAnnouncement.title}"`,
        [UserRole.RESIDENT, UserRole.DOORMAN]
    );
    addActivityLog(ActivityType.ANNOUNCEMENT_CREATED, `Novo comunicado "${newAnnouncement.title}" criado.`, 'Síndico');
    return Promise.resolve(newAnnouncement);
  },

  getUserById: async (id: number): Promise<User | undefined> => Promise.resolve(users.find(u => u.id === id)),
  
  getNotifications: async(userId: number): Promise<Notification[]> => {
    return Promise.resolve(notifications.filter(n => n.userId === userId && !n.read).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
  },

  markNotificationsAsRead: async(userId: number, notificationIds?: number[]): Promise<void> => {
    if (notificationIds && notificationIds.length > 0) {
        // Mark specific notifications as read
        notifications = notifications.map(n => 
            n.userId === userId && notificationIds.includes(n.id) ? {...n, read: true} : n
        );
    } else {
        // Mark all as read if no IDs are provided
        notifications = notifications.map(n => n.userId === userId ? {...n, read: true} : n);
    }
    return Promise.resolve();
  },

  // --- GALLERY API ---
  getGalleryImages: async (): Promise<GalleryImage[]> => {
    return Promise.resolve(galleryImages.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()));
  },

  uploadGalleryImage: async (imageData: { uploaderId: number; title: string; imageUrl: string; }): Promise<GalleryImage> => {
    const newImage: GalleryImage = {
      id: nextImageId++,
      ...imageData,
      uploadedAt: new Date().toISOString(),
    };
    galleryImages.push(newImage);
    createNotificationForRoles(
      `Uma nova foto foi adicionada à galeria: "${newImage.title}"`,
      [UserRole.RESIDENT]
    );
    addActivityLog(ActivityType.IMAGE_UPLOADED, `Foto "${newImage.title}" adicionada à galeria.`, 'Síndico');
    return Promise.resolve(newImage);
  },

  deleteGalleryImage: async (imageId: number): Promise<boolean> => {
    const initialLength = galleryImages.length;
    const imageToDelete = galleryImages.find(img => img.id === imageId);
    galleryImages = galleryImages.filter(img => img.id !== imageId);
    const success = galleryImages.length < initialLength;
    if (success && imageToDelete) {
        addActivityLog(ActivityType.IMAGE_DELETED, `Foto "${imageToDelete.title}" removida da galeria.`, 'Síndico');
    }
    return Promise.resolve(success);
  },

  saveShiftNotes: async (notes: string, doormanName: string): Promise<void> => {
    addActivityLog(ActivityType.SHIFT_NOTES_SAVED, notes, doormanName);
    const message = `O porteiro ${doormanName} salvou novas anotações de turno.`;
    createNotificationForRoles(
      message,
      [UserRole.MANAGER, UserRole.DOORMAN]
    );
    return Promise.resolve();
  },

  // --- AUDIO ANNOUNCEMENTS API ---
  getAudioAnnouncements: async (): Promise<AudioAnnouncement[]> => {
    return Promise.resolve(audioAnnouncements.sort((a, b) => new Date(b.sentDate).getTime() - new Date(a.sentDate).getTime()));
  },

  createAudioAnnouncement: async (data: { managerId: number; title: string; audioUrl: string; }): Promise<AudioAnnouncement> => {
    const newAudio: AudioAnnouncement = {
      id: nextAudioAnnouncementId++,
      ...data,
      sentDate: new Date().toISOString(),
    };
    audioAnnouncements.push(newAudio);
    createNotificationForRoles(
      `Novo comunicado em áudio: "${newAudio.title}"`,
      [UserRole.RESIDENT, UserRole.DOORMAN]
    );
    addActivityLog(ActivityType.AUDIO_ANNOUNCEMENT_CREATED, `Comunicado de áudio "${newAudio.title}" criado.`, 'Síndico');
    return Promise.resolve(newAudio);
  },

  deleteAudioAnnouncement: async (audioId: number): Promise<boolean> => {
    const initialLength = audioAnnouncements.length;
    const audioToDelete = audioAnnouncements.find(a => a.id === audioId);
    audioAnnouncements = audioAnnouncements.filter(a => a.id !== audioId);
    const success = audioAnnouncements.length < initialLength;
    if (success && audioToDelete) {
        addActivityLog(ActivityType.AUDIO_ANNOUNCEMENT_DELETED, `Comunicado de áudio "${audioToDelete.title}" removido.`, 'Síndico');
    }
    return Promise.resolve(success);
  },

  // --- Activity Log API ---
  getActivityLogs: async (startDateISO: string, endDateISO: string): Promise<ActivityLog[]> => {
    await new Promise(res => setTimeout(res, 500)); // Simulate network delay
    const start = new Date(startDateISO);
    const end = new Date(endDateISO);

    return Promise.resolve(
        activityLogs
            .filter(log => {
                const logDate = new Date(log.timestamp);
                return logDate >= start && logDate <= end;
            })
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    );
  },

  notifyManagerOfReport: async (doormanName: string, startDate: string, endDate: string): Promise<void> => {
    const message = `O porteiro ${doormanName} gerou um relatório de plantão para o período de ${new Date(startDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})} a ${new Date(endDate).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}.`;
    createNotificationForRoles(message, [UserRole.MANAGER]);
    return Promise.resolve();
  },
};