import multer from "multer";
import { MulterEnums } from "../enums/multer.enums.js";
import {tmpdir} from "os"





export const upload=({storagekey=MulterEnums.DiskStorage}:{storagekey?:MulterEnums})=>{
    const Storage=storagekey==MulterEnums.MemoryStorage ? multer.memoryStorage():multer.diskStorage({
        destination:(req,file,cb)=>{
            cb(null,tmpdir())
        },
        filename:(req,file,cb)=>{
            const uniquename=`${Date.now}-${file.originalname}`
            cb(null,uniquename)
        }

    })
        return multer({storage:Storage})
}

