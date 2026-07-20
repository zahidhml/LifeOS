import { prisma } from "../../core/DatabaseManager";
import { PrismaClient } from "@prisma/client";

export abstract class BaseRepository {
  protected db: PrismaClient;

  constructor() {
    this.db = prisma;
  }
}
