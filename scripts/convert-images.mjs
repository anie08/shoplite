import sharp from "sharp";
import { readdir } from "node:fs/promises";
import { join, extname } from "node:path";

const ROOT = "public/images";

const walk = async (dir) => {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) {
            await walk(path);
            continue;
        }
        const ext = extname(entry.name).toLowerCase();
        if (ext !== ".png" && ext !== ".jpg") continue;

        const base = path.slice(0, -ext.length);
        await sharp(path).webp({ quality: 80 }).toFile(base + ".webp");
        await sharp(path).avif({ quality: 50 }).toFile(base + ".avif");
        console.log("converted", path);
    }
};

await walk(ROOT);
console.log("done");