import Queue from 'bull';

class QueueService {
  private jobQueue: Queue.Queue;

  constructor() {
    this.jobQueue = new Queue('jobQueue');
    this.jobQueue.process(async (job) => {
      // Process job here
      console.log('Processing job:', job.data);
    });
  }

  async addJob(data: any) {
    try {
      await this.jobQueue.add(data);
    } catch (error) {
      console.error('Error adding job to queue:', error);
    }
  }
}

export default new QueueService();