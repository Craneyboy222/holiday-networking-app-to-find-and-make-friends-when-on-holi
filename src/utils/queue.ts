import Queue from 'bull';

const emailQueue = new Queue('email');

export function addEmailToQueue(data: object) {
  emailQueue.add(data);
}