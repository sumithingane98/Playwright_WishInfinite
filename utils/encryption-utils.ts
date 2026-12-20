import cryptoJs from 'crypto-js';

export default class EncryptionUtils {

    private secretKey: string;

    constructor(){        
        if(process.env.SECRET_KEY){
            this.secretKey = process.env.SECRET_KEY;
        } else {
            throw new Error("SECRET_KEY environment variable is not set.");
        }
    }

    public encryptData(data: string): string {
        const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
        // console.log(encryptedData);
        return encryptedData;
    }

    public decryptData(encData: string): string {
        const decryptedData = cryptoJs.AES.decrypt(encData, this.secretKey).toString(cryptoJs.enc.Utf8);
        // console.log(decryptedData);
        return decryptedData;
    }

}