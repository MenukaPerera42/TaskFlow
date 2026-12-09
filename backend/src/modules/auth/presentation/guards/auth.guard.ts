import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { VerifyAccessTokenUseCase } from '../../application/verify-access-token.use-case.js';
import type { AuthenticatedUser } from '../../domain/authenticated-user.js';

interface AuthenticatedRequest {
  headers: {
    authorization?: string;
  };
  user?: AuthenticatedUser;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly verifyAccessToken: VerifyAccessTokenUseCase,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    const authorization = request.headers.authorization;
    const match = authorization?.match(/^Bearer\s+(\S+)$/i);

    if (!match) {
      throw new UnauthorizedException('Access token required');
    }

    const user = await this.verifyAccessToken.execute(match[1]);

    if (!user) {
      throw new UnauthorizedException('Invalid access token');
    }

    request.user = user;

    return true;
  }
}