import { type } from "arktype";
import { secretString } from "@prisma/composer/arktype";
import nodeBuild from "@prisma/composer/node";
import { compute } from "@prisma/composer-prisma-cloud";
import { dataContract, postgres } from "@prisma/composer-prisma-cloud/orm";
import contractJson from "./prisma/contract.json" with { type: "json" };

const contract = dataContract(contractJson);

export default compute({
  name: "api",
  deps: { db: postgres(contract) },
  input: type({ jwtSecret: secretString() }),
  build: nodeBuild({
    module: import.meta.url,
    dir: ".",
    entry: "server.js",
    dependencies: "external",
  }),
});
