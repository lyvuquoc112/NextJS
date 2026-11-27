import { defineContract, now } from "@prisma/orm-sqlite/contract-builder";

export const contract = defineContract({}, ({ field, model, gen, type }) => ({
  models: {
    Movie: model("Movie", {
      fields: {
        id: field.column(type.String()).id().onCreate(gen.cuid(2)),
        title: field.column(type.String()),
        description: field.column(type.String()),
        image: field.column(type.String()),
        createdAt: field
          .column(type.DateTime())
          .default(now())
          .onCreate(gen.now()),
        updatedAt: field.column(type.temporal.UpdatedAt()),
      },
    }),
  },
}));
