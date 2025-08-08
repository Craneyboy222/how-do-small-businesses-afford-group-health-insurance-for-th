import { EventEmitter } from 'events';

const eventEmitter = new EventEmitter();

function emitEvent(event: string, data: any): void {
  eventEmitter.emit(event, data);
}

function registerEvent(event: string, listener: (...args: any[]) => void): void {
  eventEmitter.on(event, listener);
}

export { emitEvent, registerEvent };