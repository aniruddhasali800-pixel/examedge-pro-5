import multer from "multer"

let storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        if (file.fieldname === "video" || file.fieldname === "short") {
            cb(null , "./data/video")
        } else {
            cb(null , "./data/thumbnail")
        }
    },
    filename:(req,file,cb)=>{
        cb(null , file.originalname)
    }

})
const upload = multer({storage})

export default upload