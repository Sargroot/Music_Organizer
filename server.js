const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();

const audioStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, __dirname);
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },
});

const audioUpload = multer({ storage: audioStorage });

const imageStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, __dirname);
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },
});

const imageUpload = multer({ storage: imageStorage });

app.post('/upload', audioUpload.single('music-upload'), (req, res) => {
    if (req.file) {
        console.log('Audio file uploaded successfully:', req.file.originalname);
        res.status(200).send('Audio file uploaded successfully');
    } else {
        res.status(400).send('No audio file uploaded');
    }
});

app.post('/image-upload', imageUpload.single('image-upload'), (req, res) => {
    if (req.file) {
        console.log('Image file uploaded successfully:', req.file.originalname);
        res.status(200).send('Image file uploaded successfully');
    } else {
        res.status(400).send('No image file uploaded');
    }
});

app.use(express.static(__dirname));

app.listen(3000, () => {
    console.log('Server is running on port http://127.0.0.1:3000');
});