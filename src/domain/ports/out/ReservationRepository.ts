import { Reservation } from "../../entities/Reservation";

export interface ReservationRepository {
  save(reservation: Reservation): void;
}
