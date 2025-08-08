import { ConnectionPoolService } from '../services/ConnectionPoolService';

const pool = ConnectionPoolService.getPool();

export default pool;
