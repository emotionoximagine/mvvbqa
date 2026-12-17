// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { authenticator } from 'otplib';
const secret = 'KVKFKRCPNZQUYMLXOVYDSQKJKZDTSRLD';
const token = authenticator.generate(secret);

console.log("token", token)

const aaa = authenticator.generateSecret(30);
console.log(aaa)