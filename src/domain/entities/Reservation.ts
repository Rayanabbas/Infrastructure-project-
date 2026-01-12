import { ReservationStatus } from "../value-objects/ReservationStatus";
import { DateRange } from "./DateRange";
import { Room } from "./Room";
import { Customer } from "./Customer";

export class Reservation {
  private status: ReservationStatus = ReservationStatus.PENDING;

  constructor(
    public readonly id: string,
    public readonly customer: Customer,
    public readonly room: Room,
    public readonly period: DateRange
  ) {}

  confirm() {
    if (this.status !== ReservationStatus.PENDING) {
      throw new Error("Reservation cannot be confirmed");
    }
    this.status = ReservationStatus.CONFIRMED;
  }

  cancel() {
    this.status = ReservationStatus.CANCELLED;
  }

  getStatus() {
    return this.status;
  }
}
