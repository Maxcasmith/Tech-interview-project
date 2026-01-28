import type { Entity } from "@entities/Entity";

export interface listDTOInterface {
  maximum: number | undefined
}

export interface Repository<G extends Entity> {
    list: (blueprints:listDTOInterface) => Promise<G[]>
    create: (blueprints:G) => Promise<G>
}
