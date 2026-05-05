import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';

/**
 * WHY .spec FILES?
 * These files contain Unit Tests. They help us verify that the Controller logic
 * (routing, status codes, input validation) works as expected.
 */
describe('UsersController', () => {
  let controller: UsersController;

  /**
   * beforeEach():
   * Sets up the environment before each test. We create a mock module 
   * specifically for the Controller to test it without real DB connections.
   */
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  /**
   * it():
   * A specific test requirement. 
   */
  it('should be defined', () => {
    /**
     * expect():
     * Checks if the controller was successfully created.
     */
    expect(controller).toBeDefined();
  });
});

