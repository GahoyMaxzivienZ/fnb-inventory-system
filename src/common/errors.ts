import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';

// "Product not found." + "No product exists with ID 99."
export const notFound = (label: string, id: number | string) =>
  new NotFoundException({
    message: `${label.charAt(0).toUpperCase()}${label.slice(1)} not found.`,
    errors: [`No ${label} exists with ID ${id}.`],
  });

export const validationFailed = (...errors: string[]) =>
  new BadRequestException({ message: 'Validation failed.', errors });

export const conflict = (message: string, detail: string) =>
  new ConflictException({ message, errors: [detail] });
