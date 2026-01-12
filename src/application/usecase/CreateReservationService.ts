import { CreateReservationUseCase } from "../../domain/ports/in/CreateReservationUseCase";
import { ReservationRepository } from "../../domain/ports/out/ReservationRepository";
import { NotificationService } from "../../domain/ports/out/NotificationService";
import { Reservation } from "../../domain/entities/Reservation";
import { Room } from "../../domain/entities/Room";
import { Customer } from "../../domain/entities/Customer";
import { DateRange } from "../../domain/entities/DateRange";
import { CreateReservationCommand } from "../dto/CreateReservationCommand";

export class CreateReservationService implements CreateReservationUseCase {
  constructor(
    private repository: ReservationRepository,
    private notifier: NotificationService
  ) {}

  execute(command: CreateReservationCommand): void {
    const reservation = new Reservation(
      command.reservationId,
      new Customer(command.customerId, "client@email.com"),
      new Room(command.roomId, "101", 2),
      new DateRange(new Date(), new Date(Date.now() + 86400000))
    );

    this.repository.save(reservation);
    this.notifier.send("Reservation created");
  }
}
