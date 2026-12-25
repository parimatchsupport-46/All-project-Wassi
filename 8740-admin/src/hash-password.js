import bcrypt from 'bcryptjs';
import { createInterface } from 'node:readline/promises';
// Password is read from a private interactive terminal, not a command argument.
if(!process.stdin.isTTY){console.error('Run this command in a private interactive terminal.');process.exit(1)}
const rl=createInterface({input:process.stdin,output:process.stdout});
console.log('Warning: input may be visible in this terminal. Do not share it or commit the hash.');
const password=await rl.question('Admin password (at least 12 characters): ');rl.close();
if(password.length<12){console.error('Password must be at least 12 characters.');process.exit(1)}
console.log(await bcrypt.hash(password,12));
