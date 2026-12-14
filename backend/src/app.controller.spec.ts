import { Test, type TestingModule } from '@nestjs/testing';
import { describe, beforeEach, afterEach, it, expect, vi } from 'vitest';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { VerifyAccessTokenUseCase } from './modules/auth/application/verify-access-token.use-case.js';

describe('AppController', () => {
  let appController: AppController;
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          provide: VerifyAccessTokenUseCase,
          useValue: {
            execute: vi.fn().mockResolvedValue(null),
          },
        },
      ],
    }).compile();

    appController = module.get<AppController>(AppController);
  });

  afterEach(async () => {
    await module.close();
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });
});