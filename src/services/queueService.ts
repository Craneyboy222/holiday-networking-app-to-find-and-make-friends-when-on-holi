import Queue from 'bull';

export class QueueService {
  private jobQueue = new Queue('jobQueue');

  async addJob(jobData: any) {
    try {
      await this.jobQueue.add(jobData);
    } catch (error) {
      console.error('Error adding job to queue:', error);
    }
  }

  processJobs() {
    this.jobQueue.process(async (job, done) => {
      try {
        console.log('Processing job:', job.data);
        // Process the job here
        done();
      } catch (error) {
        console.error('Error processing job:', error);
        done(error);
      }
    });
  }
}