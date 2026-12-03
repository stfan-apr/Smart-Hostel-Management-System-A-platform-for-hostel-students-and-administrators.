import {prisma} from '../lib/prisma.js';
// OOP: queue behavior is encapsulated in a service class.
export class QueueService{
 async join(userId:number,machine:string){
  const existing=await prisma.queueEntry.findFirst({where:{userId,machine,status:'WAITING'}});
  if(existing)throw new Error('You already have an active entry for this machine.');
  return prisma.queueEntry.create({data:{userId,machine}});
 }
 async list(){return prisma.queueEntry.findMany({where:{status:'WAITING'},include:{user:{select:{name:true}}},orderBy:{createdAt:'asc'}});}
}
