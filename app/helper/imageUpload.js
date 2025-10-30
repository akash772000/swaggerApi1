const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ✅ Ensure upload folder exists
const imageFolderPath = path.join(__dirname, '../../uploads/images');
if (!fs.existsSync(imageFolderPath)) {
  fs.mkdirSync(imageFolderPath, { recursive: true });
}

// ✅ Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, imageFolderPath);
  },
  filename: (req, file, cb) => {
    const newFilename = Date.now() + path.extname(file.originalname);
    cb(null, newFilename);
  }
});

// ✅ File filter
const filter = (req, file, cb) => {
  if (file.mimetype.startsWith('image')) {
    cb(null, true);
  } else {
    cb(new Error('Only images are allowed!'), false);
  }
};

// ✅ Upload middleware
const upload = multer({
  storage: storage,
  fileFilter: filter,
  limits: { fileSize: 1024 * 1024 * 5 } // 5MB limit
});

module.exports = upload;
