export async function getResData(){
    try {
        const Res= await fetch("https://api.freeapi.app/api/v1/public/randomjokes")

        const JokesRes= await Res.json();
        if(!JokesRes.success){
            throw new Error(JokesRes.message);
        }
        return JokesRes;

    } catch (error) {
        throw new Error(error.message);
    }
}

export  async  function getJokes(){

    try {
        const data= await getResData();
        if(!data.success){
            throw new Error("data not found");
        }
        return data["data"]['data'];
    
    } catch (error) {
        console.log(error.message);
    }
}