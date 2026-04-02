import fs from "node:fs";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";
import ffmpeg from "fluent-ffmpeg";

const publicDir = path.join(process.cwd(), "public");
const supportedExtensions = new Set([".webm"]);

ffmpeg.setFfmpegPath(ffmpegPath);

async function walk(dir) {
  const entries = await fs.promises.readdir(dir, { withFileTypes: true });
  const results = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        return walk(fullPath);
      }

      return supportedExtensions.has(path.extname(entry.name).toLowerCase())
        ? [fullPath]
        : [];
    }),
  );

  return results.flat();
}

function compressVideo(filePath) {
  const tempPath = `${filePath}.optimized.webm`;

  return new Promise((resolve, reject) => {
    ffmpeg(filePath)
      .outputOptions([
        "-movflags +faststart",
        "-preset veryfast",
        "-crf 30",
        "-b:v 0",
      ])
      .videoCodec("libvpx-vp9")
      .noAudio()
      .on("end", async () => {
        try {
          const [originalSize, optimizedSize] = await Promise.all([
            fs.promises.stat(filePath),
            fs.promises.stat(tempPath),
          ]);

          if (optimizedSize.size < originalSize.size) {
            await fs.promises.copyFile(tempPath, filePath);
            console.log(
              `optimized ${path.basename(filePath)} ${Math.round(originalSize.size / 1024)}KB -> ${Math.round(optimizedSize.size / 1024)}KB`,
            );
          } else {
            console.log(`skipped ${path.basename(filePath)} (already smaller)`);
          }

          await fs.promises.unlink(tempPath);
          resolve();
        } catch (error) {
          reject(error);
        }
      })
      .on("error", async (error) => {
        try {
          if (fs.existsSync(tempPath)) {
            await fs.promises.unlink(tempPath);
          }
        } catch {
          // Keep the original ffmpeg error as the useful one.
        }

        reject(error);
      })
      .save(tempPath);
  });
}

async function main() {
  if (!fs.existsSync(publicDir)) {
    console.log("public directory not found");
    return;
  }

  const files = await walk(publicDir);

  if (files.length === 0) {
    console.log("no videos found to optimize");
    return;
  }

  for (const file of files) {
    await compressVideo(file);
  }
}

main().catch((error) => {
  console.error("video optimization failed");
  console.error(error);
  process.exitCode = 1;
});
