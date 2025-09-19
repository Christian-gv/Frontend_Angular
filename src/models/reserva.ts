export interface Reserva {
  reservaId?: number;
  turistaId: number;
  destinoId: number;
  fechaReserva?: Date;
  fechaViaje: Date;
  numeroPersonas: number;
  total: number;
  estado?: string;
}