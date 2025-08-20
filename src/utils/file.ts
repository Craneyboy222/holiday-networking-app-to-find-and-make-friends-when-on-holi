import fs from 'fs';

export function readFile(path: string): string {
  return fs.readFileSync(path, 'utf8');
}

export function writeFile(path: string, data: string): void {
  fs.writeFileSync(path, data);
}