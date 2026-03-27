import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class JwtUtilsService{
    constructor(private readonly jwt:JwtService){}   
    
    genarateToken(payload:any){
        
        return this.jwt.sign({id:payload.id,phone:payload.phone,role:payload.role,imageUrl:payload.image})
    }
    
    verifyToken(token:string){
        return this.jwt.verify(token)
    }

}
