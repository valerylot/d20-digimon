"use client";

import { getDigimon } from "@/lib/digimon";
import { Digimon } from "@/types/digimon";
import { useEffect, useState } from "react";
import Image from "next/image";

const DigimonList = () => {
    const [digimonList, setDigimonList] = useState<Digimon[]>([]);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadDigimon = async () => {
            const data = await getDigimon();
            
            setDigimonList(data);
            setLoading(false);
        }

        loadDigimon();
    }, []);

    if(loading){
        return <p className="text-zinc-500">Loading the list...</p>;
    }

    if(digimonList.length === 0){
        return <p className="text-zinc-500">NO Digimon came back</p>;
    }

  return (
    <ul className="space-y-2">
        {
            digimonList.map((digimon) => (
                <li key={digimon.name} className="flex items-center gap-3 rounded-sm border border-zinc-200 bg-white px-4 py-3">
                    <Image
                        src="/blobmon.png"
                        alt="The best Digimon ever. The best Digimon EVER."
                        width={96}
                        height={96}
                        className="h-10 w-10 rounded-sm"
                    />
                    <span className="font-medium text-zinc-900">{digimon.name}</span>
                    <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">{digimon.level}</span>
                </li>
            ))
        }
    </ul>
  )
}

export default DigimonList