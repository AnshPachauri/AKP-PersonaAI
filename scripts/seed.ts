const { PrismaClient } = require("../lib/generated/prisma");

const db = new PrismaClient();

async function main(){
    try{
        console.log("Seeding database...");
        await db.Category.createMany({
            data: [
                {
                    name: "Famous People",
                },
                {
                    name: "Movies & TV",
                },
                {
                    name: "Musicians",
                },
                {
                    name: "Games",
                },
                {
                    name: "Philosophy",
                },
            ]
        })
    }catch(e){
        console.log(e);
    }finally{
        await db.$disconnect();
    }
}
main();