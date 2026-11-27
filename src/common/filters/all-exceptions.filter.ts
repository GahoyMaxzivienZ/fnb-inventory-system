import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

const withDot = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

// Every error in the API uses the same "Standard Error Response" format (Lab 05).
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('Exception');

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error.';
    let errors: string[] = ['An unexpected error occurred.'];

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const body = exception.getResponse();

      if (typeof body === 'string') {
        message = withDot(body);
        errors = [message];
      } else {
        const b = body as { message?: string | string[]; errors?: string[] };
        if (Array.isArray(b.message)) {
          message = 'Validation failed.';
          errors = (b.errors ?? b.message).map(withDot);
        } else {
          message = withDot(b.message ?? exception.message);
          errors = (b.errors ?? [message]).map(withDot);
        }
      }
      // Rate limit reached (NestJS throttler)
      if (statusCode === HttpStatus.TOO_MANY_REQUESTS) {
        message = 'Too many requests.';
        errors = ['Rate limit exceeded. Please try again in a minute.'];
      }
    } else {
      this.logger.error(exception instanceof Error ? exception.stack : String(exception));
    }

    response.status(statusCode).json({
      success: false,
      statusCode,
      message,
      errors,
      timestamp: new Date().toISOString(),
    });
  }
}
