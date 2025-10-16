import type { ObjectId } from 'mongoose';

export class Reward {
  constructor(
    public name: string,
    public cost: number,
    public isArchived: boolean,
    public creationDate: Date,
    public updatedDate?: Date,
    public _id?: ObjectId
  ) {}
}
