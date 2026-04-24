import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Ensure public/images exists
  const uploadDir = path.join(process.cwd(), 'public', 'images');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // Configure multer for uploads
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const key = req.body.key || 'image';
      const ext = path.extname(file.originalname) || '.jpg';
      const timestamp = Date.now();
      cb(null, `${key}_${timestamp}${ext}`);
    }
  });

  const upload = multer({ storage });

  app.use(express.json({ limit: '50mb' }));

  // API to handle image uploads
  app.post('/api/upload-image', upload.single('image'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const publicPath = `/images/${req.file.filename}`;
    res.json({ url: publicPath });
  });

  // API to handle URL updates (saving to a JSON config that persists)
  const configPath = path.join(process.cwd(), 'image-config.json');
  app.get('/api/images', (req, res) => {
    if (fs.existsSync(configPath)) {
      const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      res.json(config);
    } else {
      res.json({});
    }
  });

  app.post('/api/save-config', (req, res) => {
    fs.writeFileSync(configPath, JSON.stringify(req.body, null, 2));
    res.json({ success: true });
  });

  app.post('/api/persist-to-code', (req, res) => {
    const images = req.body;
    const contextPath = path.join(process.cwd(), 'src', 'context', 'ImageContext.tsx');
    
    if (fs.existsSync(contextPath)) {
      let content = fs.readFileSync(contextPath, 'utf-8');
      
      const startMarker = '// @START_DEFAULT_IMAGES';
      const endMarker = '// @END_DEFAULT_IMAGES';
      
      const startIndex = content.indexOf(startMarker);
      const endIndex = content.indexOf(endMarker);

      if (startIndex !== -1 && endIndex !== -1) {
        const pre = content.substring(0, startIndex + startMarker.length);
        const post = content.substring(endIndex);
        const newObject = `\nconst defaultImages: SiteImages = ${JSON.stringify(images, null, 2)};\n`;
        
        fs.writeFileSync(contextPath, pre + newObject + post);
        res.json({ success: true, message: 'Source code updated safely!' });
      } else {
        res.status(500).json({ error: 'Could not find markers in ImageContext.tsx' });
      }
    } else {
      res.status(500).json({ error: 'ImageContext.tsx not found' });
    }
  });

  // Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
