import express from 'express'
import path from 'path'
import { fileURLToPath } from "node:url" 
const app = express()


const filename= fileURLToPath(import.meta.url);
const __dirname = path.dirname(filename);

app.use(express.static(path.join(rootFolder,"pages")));

app.listen(3000, () => {
  console.log('Server is running on port 3000');
})

