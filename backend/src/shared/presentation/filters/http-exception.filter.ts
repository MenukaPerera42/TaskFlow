import {
  Catch,
  HttpException,
  HttpStatus,
  Logger,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';

import type { Response } from 'express';

interface ErrorResponse {
  success: false;
  message: string;
  error: {
    code: string;
    details?: string[];
  };
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();

    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let details: string[] | undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();

      if (status < 500) {
        const exceptionResponse = exception.getResponse();

        if (typeof exceptionResponse === 'string') {
          message = exceptionResponse;
        } else if (
          typeof exceptionResponse === 'object' &&
          exceptionResponse !== null
        ) {
          const errorBody = exceptionResponse as {
            message?: string | string[];
          };

          if (Array.isArray(errorBody.message)) {
            message = 'Validation failed';
            details = errorBody.message;
          } else if (typeof errorBody.message === 'string') {
            message = errorBody.message;
          } else {
            message = exception.message;
          }
        }
      } else {
        message =
          status === HttpStatus.SERVICE_UNAVAILABLE
            ? 'Service temporarily unavailable'
            : 'Internal server error';
      }
    }

    if (status >= 500) {
      this.logger.error(
        `Request failed with HTTP status ${status}`,
      );
    }

    const errorResponse: ErrorResponse = {
      success: false,
      message,
      error: {
        code: this.getErrorCode(status),
        ...(details && { details }),
      },
    };

    response.status(status).json(errorResponse);
  }

  private getErrorCode(status: number): string {
    switch (status) {
      case HttpStatus.BAD_REQUEST:
        return 'BAD_REQUEST';

      case HttpStatus.UNAUTHORIZED:
        return 'UNAUTHORIZED';

      case HttpStatus.FORBIDDEN:
        return 'FORBIDDEN';

      case HttpStatus.NOT_FOUND:
        return 'NOT_FOUND';

      case HttpStatus.METHOD_NOT_ALLOWED:
        return 'METHOD_NOT_ALLOWED';

      case HttpStatus.CONFLICT:
        return 'CONFLICT';

      case HttpStatus.UNPROCESSABLE_ENTITY:
        return 'UNPROCESSABLE_ENTITY';

      case HttpStatus.TOO_MANY_REQUESTS:
        return 'TOO_MANY_REQUESTS';

      case HttpStatus.INTERNAL_SERVER_ERROR:
        return 'INTERNAL_SERVER_ERROR';

      case HttpStatus.SERVICE_UNAVAILABLE:
        return 'SERVICE_UNAVAILABLE';

      default:
        return `HTTP_${status}`;
    }
  }
}