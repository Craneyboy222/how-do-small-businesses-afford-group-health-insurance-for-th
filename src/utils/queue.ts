import { Queue, Worker } from 'bull';
import { Logger } from './logger';

const queue = new Queue('task-queue');

export function addTaskToQueue(taskName: string, data: any) {
  try {
    queue.add(taskName, data);
    Logger.info(`Task added to queue: ${taskName}`);
  } catch (error) {
    Logger.error(`Failed to add task to queue: ${error.message}`);
    throw new Error('Task queueing failed');
  }
}

export function processQueue(taskName: string, callback: (job: any) => void) {
  try {
    queue.process(taskName, async (job) => {
      await callback(job);
      Logger.info(`Task processed: ${taskName}`);
    });
  } catch (error) {
    Logger.error(`Failed to process queue: ${error.message}`);
    throw new Error('Queue processing failed');
  }
}
