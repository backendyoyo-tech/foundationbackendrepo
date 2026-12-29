import "dotenv/config";
import { defineConfig as ormConfig, prisma7Schema, postgres17, postgresDriver } from "@prisma/orm-postgres/config";
import { defineConfig } from "@prisma/composer/config";
import { nodeBuild } from "@prisma/composer/node/control";
import { prismaCloud, prismaState } from "@prisma/composer-prisma-cloud/control";
import { definePrismaConfig } from "prisma/config";

export default definePrismaConfig({
  orm: ormConfig({
    contract: prisma7Schema("Backend/prisma/schema.prisma", {
      requiredCapabilities: [...postgres17, ...postgresDriver],
    }),
    output: "Backend/src/prisma",
    db: { connection: process.env["DATABASE_URL"] },
  }),
  deploy: defineConfig({
    entry: "./module.mjs",
    extensions: [prismaCloud(), nodeBuild()],
    state: prismaState(),
  }),
});
