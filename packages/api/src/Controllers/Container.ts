import { UserRepository, type UserRepositoryInterface } from "@repositories/UserRepository/UserRepository"
import { UserController } from "./UserController/UserController";

export class Container {
    private static _userRepository: UserRepositoryInterface  
    private static _userController: UserController;

    static get userRepository() {
      if (!this._userRepository) this._userRepository = new UserRepository();
      return this._userRepository
    }

    static get userController(): UserController {
      if (!this._userController) {
        this._userController = new UserController(this.userRepository);
      }
      return this._userController;
    }

    static getControllerInstances() {
      const instances = new Map();
        instances.set(UserController, this.userController);
      return instances;
    }
}
