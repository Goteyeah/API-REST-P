const multer = require ('multer');
const path = require('path');


//configuration du stockage de fichiers
const storage = multer.diskStorage({
    destination: './upload',
    filename: (req,file, cb) => {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname))
    }
});

const upload = multer({storage: storage});

module.exports = (app) => {
// ROUTE POUR UPLOADER LE FICHIER
app.post('/upload',upload.single('fichier'), (req, res) =>{
    if (!req.file){
        return res.status(400).json({ message: "Auncun fichier reçu"});
    }
    res.json({message: 'Fichier uploader avec succès', fichier: req.file.path})
});
 
}