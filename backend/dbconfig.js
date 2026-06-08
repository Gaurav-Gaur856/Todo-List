import { MongoClient} from 'mongodb'
const url = 'mongodb://127.0.0.1:27017'
const database ='college'
export const collectionName ='semester'
const client = new MongoClient(url);
export const connection = async ()=>{


    const connect =await client.connect();
    return await connect.db(database)
 }

