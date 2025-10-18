export enum UserRole {
  RESIDENT = 'Morador',
  MANAGER = 'Síndico',
  DOORMAN = 'Porteiro',
}

export enum ReservationStatus {
  PENDING = 'Pendente',
  APPROVED = 'Aprovada',
  REJECTED = 'Rejeitada',
}

export enum VisitorStatus {
  AUTHORIZED = 'Autorizado',
  CHECKED_IN = 'Entrada Registrada',
  CHECKED_OUT = 'Saída Registrada',
}

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  apartment?: string;
  isConfirmed: boolean;
  confirmationCode?: string;
  phone?: string;
  block?: string;
  cpf?: string;
  address?: string;
}

export interface CommonSpace {
  id: number;
  name: string;
  description: string;
}

export interface Reservation {
  id: number;
  spaceId: number;
  residentId: number;
  date: string;
  startTime: string;
  endTime: string;
  status: ReservationStatus;
}

export interface Visitor {
  id: number;
  residentId: number;
  name: string;
  cpf?: string;
  vehicle?: string;
  carPlate?: string;
  visitDate: string;
  entryTime: string;
  exitTime?: string;
  status: VisitorStatus;
  destinationBlock?: string;
  destinationApartment?: string;
}

export interface Announcement {
  id: number;
  managerId: number;
  title: string;
  message: string;
  sentDate: string;
}

export interface AudioAnnouncement {
  id: number;
  managerId: number;
  title: string;
  audioUrl: string; // Will store as base64 data URL
  sentDate: string;
}

export interface Notification {
  id: number;
  userId: number; // To whom the notification is for
  message: string;
  read: boolean;
  createdAt: Date;
}

export interface GalleryImage {
  id: number;
  uploaderId: number;
  title: string;
  imageUrl: string; // Will store as base64 data URL
  uploadedAt: string;
}

export enum ActivityType {
  RESERVATION_CREATED = 'Reserva Criada',
  RESERVATION_STATUS_CHANGED = 'Status de Reserva Alterado',
  VISITOR_AUTHORIZED = 'Visitante Autorizado',
  VISITOR_STATUS_CHANGED = 'Status de Visitante Alterado',
  ANNOUNCEMENT_CREATED = 'Comunicado Criado',
  USER_CREATED = 'Usuário Criado',
  USER_UPDATED = 'Usuário Atualizado',
  USER_DELETED = 'Usuário Excluído',
  IMAGE_UPLOADED = 'Foto Adicionada',
  IMAGE_DELETED = 'Foto Excluída',
  SHIFT_NOTES_SAVED = 'Anotações do Turno Salvas',
  AUDIO_ANNOUNCEMENT_CREATED = 'Comunicado de Áudio Criado',
  AUDIO_ANNOUNCEMENT_DELETED = 'Comunicado de Áudio Excluído',
  SPACE_CREATED = 'Espaço Comum Criado',
  SPACE_UPDATED = 'Espaço Comum Atualizado',
  SPACE_DELETED = 'Espaço Comum Excluído',
}

export interface ActivityLog {
  id: number;
  timestamp: string;
  type: ActivityType;
  description: string;
  userName?: string; 
}