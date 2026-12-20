import { test as baseTest } from './pom-fixture';
import EncryptionUtils from '../utils/encryption-utils';

type CommonFixtureType = {
    encryptionUtils: EncryptionUtils
}

export const test = baseTest.extend<CommonFixtureType> ({
    encryptionUtils: async ({}, use) => {
        use(new EncryptionUtils());
    }
})