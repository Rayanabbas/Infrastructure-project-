import { Reservation } from "../../domain/entities/Reservation";
import { Room } from "../../domain/entities/Room";
import { Customer } from "../../domain/entities/Customer";
import { DateRange } from "../../domain/entities/DateRange";

test("Reservation can be confirmed", () => {
  const reservation = new Reservation(
    "1",
    new Customer("c1", "test@test.com"),
    new Room("r1", "101", 2),
    new DateRange(new Date(), new Date(Date.now() + 1000))
  );

  reservation.confirm();
  expect(reservation.getStatus()).toBe("CONFIRMED");
});
