import DigimonList from "@/components/DigimonList";


export default function Home() {
  return (
   <main className="mx-auto max-w-2xl p-8">
    <h1 className="mb-6 text-3xl font-bold">Digidex</h1>
    <DigimonList />
   </main>
  );
}
