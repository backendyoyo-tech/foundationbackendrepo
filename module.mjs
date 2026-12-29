import { appRoot } from "@prisma/composer";
import { compute, variable } from "@prisma/composer-prisma-cloud";
import { dataContract, postgres } from "@prisma/composer-prisma-cloud/orm";
import apiService from "./Backend/src/service.mjs";
import contractJson from "./Backend/src/prisma/contract.json" with { type: "json" };

const contract = dataContract(contractJson);

export default appRoot("foundationbackendrepo", ({ provision }) => {
  // Values only the operator has
  const jwtSecret = provision(variable.secret({ name: "JWT_SECRET" })); // Signs login and OTP JWT tokens.

  // Resources and services
  const database = provision(
    postgres({
      name: "database",
      contract,
      config: "./prisma.config.ts",
      targetRef: "@contract",
    }),
  );

  provision(apiService, { deps: { db: database }, input: { jwtSecret } });
});
