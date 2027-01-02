import { closeSync, openSync, readFileSync, readdirSync, writeSync } from "node:fs";
import { join } from "node:path";
import { crc32 } from "node:zlib";

// Puts every file under `folder` into a zip at `out`. Nothing is compressed: GIFs, MP4s, JPGs, and PNGs already are.
// The press kit's zip is made with the site, because it's over GitHub's 100 MB limit for a file in the repo.
export function zipFolder(folder, out, title) {
  const names = readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile() && !f.name.endsWith(".zip"))
    .map((f) => join(f.parentPath, f.name)).sort();
  const zip = openSync(out, "w");
  const index = [];
  let at = 0;
  const write = (data) => { writeSync(zip, data); at += data.length; };
  for (const file of names) {
    const data = readFileSync(file);
    const name = Buffer.from(`${title}/${file.slice(folder.length + 1).replaceAll("\\", "/")}`);
    const about = Buffer.alloc(26); // version, flags (UTF-8 names), method (stored), time, date (Jan 1, 2027), CRC, sizes, name length, extra length
    [[20, 0], [0x800, 2], [0, 4], [0, 6], [(47 << 9) | (1 << 5) | 1, 8], [name.length, 22], [0, 24]].forEach(([n, o]) => about.writeUInt16LE(n, o));
    [[crc32(data), 10], [data.length, 14], [data.length, 18]].forEach(([n, o]) => about.writeUInt32LE(n, o));
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    about.copy(entry, 6);
    entry.writeUInt32LE(at, 42);
    index.push(entry, name);
    write(Buffer.from("PK\x03\x04"));
    write(about);
    write(name);
    write(data);
  }
  const start = at;
  index.forEach(write);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(names.length, 8);
  end.writeUInt16LE(names.length, 10);
  end.writeUInt32LE(at - start, 12);
  end.writeUInt32LE(start, 16);
  write(end);
  closeSync(zip);
}
