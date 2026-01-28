import type { Entity } from "@entities/Entity";

export interface UserInterface {
  id?: string;
  firstName: string,
  lastName: string,
  email: string,
  address: string,
  mobile: string,
}

export class User implements Entity {
  
  private readonly _id: string | undefined;
  private readonly _firstName: string;
  private readonly _lastName: string;
  private readonly _email: string;
  private readonly _address: string;
  private readonly _mobile: string;

  constructor({
    id, 
    firstName,
    lastName,
    email,
    address,
    mobile,
  }: UserInterface) {
    this._id = id;
    this._firstName = firstName;
    this._lastName = lastName;
    this._email = email;
    this._address = address
    this._mobile = mobile
  }

  get id() {
    return this._id;
  }
  
  get firstName() {
    return this._firstName;
  }

  get lastName() {
    return this._lastName;
  }
  
  get email() {
    return this._email;
  }
  
  get address() {
    return this._address;
  }

  get mobile() {
    return this._mobile
  }

  present() {
    return {
      id: this.id,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      address: this.address,
      mobile: this.mobile
    } 
  }
}
