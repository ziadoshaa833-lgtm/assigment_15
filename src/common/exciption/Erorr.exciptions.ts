



export class ApplicationException extends Error{
    constructor(message:string, public status:number,cause:unknown){
        super(message,{cause})
        this.name=this.constructor.name
    }
 }
    


export class BadRequestException extends ApplicationException{
    constructor(message="Bad Request",status=400,cause?:unknown){
        super(message,status,cause)
    }
}


export class NotfoundException extends ApplicationException{
    constructor(message="Not found",status=404,cause?:unknown){
        super (message,status,cause)
    }
}

export class ConflictException extends ApplicationException{
    constructor(message="Conflict Error",status=409,cause?:unknown){
        super(message,status,cause)
    }
}

export  class UnAuthorizedException extends ApplicationException{
    constructor(message="UnAuthorized Error",status=401,cause?:unknown){
        super (message,status,cause)
    }
}

export class ForbiddenException extends ApplicationException{
    constructor (message="Forbidden Erroe",status=403,cause?:unknown){
        super(message,status,cause)
    }
}








