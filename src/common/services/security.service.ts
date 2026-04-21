import { compareHash, generateHash } from "../utils/security/security.service";
export class SecurityService {
  constructor() {}
  generateHash = generateHash;
  compareHash = compareHash;
}
