import { exec } from 'child_process';

export function backupDatabase(dbName: string, filePath: string) {
  exec(`pg_dump ${dbName} > ${filePath}`, (err, stdout, stderr) => {
    if (err) {
      console.error('Error during backup:', stderr);
    } else {
      console.log('Backup successful:', stdout);
    }
  });
}