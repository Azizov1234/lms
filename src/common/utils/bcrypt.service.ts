import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt"
@Injectable()
export class BcryptUtilsService{
    async genarateHashPass(password:string){
        return await bcrypt.hash(password,10)
    }
    async comparePasswords(password:string,hashPass:string){
        return await bcrypt.compare(password,hashPass)
    }
}