import { BadRequestException, ParseIntPipe, ValidationError, ValidationPipe } from '@nestjs/common';

const flatten = (errors: ValidationError[]): string[] =>
  errors.flatMap((e) => [...Object.values(e.constraints ?? {}), ...flatten(e.children ?? [])]);

// Global validation: strips unknown fields, rejects extra fields, converts types,
// and reports errors in the Standard Error Response format.
export const buildValidationPipe = () =>
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    validationError: { target: true },
    exceptionFactory: (errors) => {
      const isQuery = errors.some((e) => e.target?.constructor?.name?.endsWith('QueryDto'));
      return new BadRequestException({
        message: isQuery ? 'Invalid query parameter.' : 'Validation failed.',
        errors: flatten(errors),
      });
    },
  });

// Used for :id path parameters.
export const ParseId = new ParseIntPipe({
  exceptionFactory: () =>
    new BadRequestException({
      message: 'Invalid path parameter.',
      errors: ['id must be a number.'],
    }),
});
