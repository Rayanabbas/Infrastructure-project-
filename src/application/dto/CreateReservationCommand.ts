export class CreateReservationCommand {
  constructor(
    public readonly reservationId: string,
    public readonly customerId: string,
    public readonly roomId: string
  ) {}
}
