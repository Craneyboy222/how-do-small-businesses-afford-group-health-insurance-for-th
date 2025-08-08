import { seedDatabase } from '../utils/seeding';

seedDatabase().then(() => console.log('Seeding completed successfully')).catch(error => console.error('Seeding error', error));