import { CreateReservationCommand } from "../../../application/dto/CreateReservationCommand";

export interface CreateReservationUseCase {
  execute(command: CreateReservationCommand): void;
}
