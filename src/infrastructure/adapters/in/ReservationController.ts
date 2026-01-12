import { CreateReservationService } from "../../../application/usecases/CreateReservationService";
import { InMemoryReservationRepository } from "../out/InMemoryReservationRepository";
import { ConsoleNotificationService } from "../out/ConsoleNotificationService";
import { CreateReservationCommand } from "../../../application/dto/CreateReservationCommand";

export class ReservationController {
  create() {
    const service = new CreateReservationService(
      new InMemoryReservationRepository(),
      new ConsoleNotificationService()
    );

    service.execute(
      new CreateReservationCommand("res1", "cust1", "room1")
    );
  }
}
