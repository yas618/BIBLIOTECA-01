import Link from 'next/link';

export default function page() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F1D2DF] text-[#8F939A]">
            <h1 className="text-2xl font-bold text-[#8F939A]">2TDS1</h1>
            <h2 className="text-lg text-[#8F939A]/90">Desenvolvimento de Sistemas Web</h2>
            <h3 className="text-base text-[#8F939A]/80">Front-End II</h3>
            <h4 className="text-sm font-medium text-[#8F939A]/80">Marcelo e Thiago</h4>

            <Link
                href="/pac"
                className="bg-[#8F939A] px-4 py-2 text-[#F1D2DF] rounded-2xl hover:bg-[#7b7f85] transition-colors shadow-sm font-medium">
                Ir para Rota pac
            </Link>
        </main>
    );
}
