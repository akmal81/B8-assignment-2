import app from "./app";
import config from "./config";
import { initDb } from "./initdb/initDb";
const port = config.port || 1000


const main = async () => {

    try {
        initDb()
        console.log("database connected!!");
        app.listen(port, () => { console.log(`Server running ${port}`); })
    } catch (error) {
        console.log(error);
    }
}

main();