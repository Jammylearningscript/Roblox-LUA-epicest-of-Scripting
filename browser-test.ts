import { visit, capture, click, query, wait, getLogs } from '../apis/browser';

export async function run() {
  await visit('/');
  await wait(2000);
  
  await capture({ label: 'Main page - OOP topic' });
  
  const logs = await getLogs('error');
  console.log('Error logs:', logs);
}
