import { IsInt, Matches, Min } from 'class-validator';

export const DATE_RULE = /^\d{4}-\d{2}-\d{2}$/;

// addedByUserId is NOT in the body: the server takes it from the JWT.
// status is NOT in the body either: it defaults to "active".
export class CreateBatchDto {
  @IsInt({ message: 'productId must be a number.' })
  productId: number;

  @IsInt({ message: 'quantity must be a number.' })
  @Min(0)
  quantity: number;

  @Matches(DATE_RULE, { message: 'dateReceived must be a valid date (YYYY-MM-DD).' })
  dateReceived: string;

  @Matches(DATE_RULE, { message: 'expirationDate must be a valid date (YYYY-MM-DD).' })
  expirationDate: string;
}
