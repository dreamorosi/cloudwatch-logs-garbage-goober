import 'aws-sdk-client-mock-vitest/extend';
import { toReceiveCommandWith } from 'aws-sdk-client-mock-vitest';
import { expect, vi } from 'vitest';

expect.extend({ toReceiveCommandWith });

// Mock console methods to prevent output during tests
vi.spyOn(console, 'error').mockReturnValue();
vi.spyOn(console, 'warn').mockReturnValue();
vi.spyOn(console, 'debug').mockReturnValue();
vi.spyOn(console, 'info').mockReturnValue();
vi.spyOn(console, 'log').mockReturnValue();
vi.stubEnv('POWERTOOLS_DEV', 'true');
