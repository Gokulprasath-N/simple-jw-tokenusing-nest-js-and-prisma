import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';

/**
 * WHY .spec FILES?
 * .spec files are used for Unit Testing. They allow us to test individual components 
 * (like Services or Controllers) in isolation to ensure they work correctly 
 * without needing the entire application to be running.
 */
describe('UsersService', () => {
  let service: UsersService;

  /**
   * beforeEach():
   * This method runs BEFORE each test case ('it' block). 
   * We use it to set up a fresh testing module and inject the service.
   * This ensures that each test starts with a clean state and doesn't 
   * affect other tests.
   */
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  /**
   * it():
   * Defines a single test case. The string description explains what 
   * the component "should" do.
   */
  it('should be defined', () => {
    /**
     * expect():
     * This is the "Assertion". We check if the actual result 
     * matches our expectation. If it doesn't, the test fails.
     */
    expect(service).toBeDefined();
  });
});

