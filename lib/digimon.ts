import { Digimon } from "@/types/digimon";

export const getDigimon = async (): Promise<Digimon[]> => {
    try {
        const res = await fetch("https://digimon-api.vercel.app/api/digimon");

        if(!res.ok){
            throw new Error("The list did not come back. Status: " + res.status);
        }

        return await res.json();
    } catch (error) {
        console.log(error);
        return [];
    }
}