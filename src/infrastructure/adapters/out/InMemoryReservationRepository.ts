import { ReservationRepository } from "../../../domain/ports/out/ReservationRepository";
import { Reservation } from "../../../domain/entities/Reservation";

export class InMemoryReservationRepository implements ReservationRepository {
  save(reservation: Reservation): void {
    console.log("Reservation saved", reservation);
  }
}
