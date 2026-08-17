'use client';

import { Card, Pagination, Spin } from 'antd';
import axios from 'axios';
import { Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function Page() {
    const [personagens, setPersonagens] = useState([]);
    const [totalDePaginas, setTotalDePaginas] = useState(0);
    const [pagina, setPagina] = useState(1);
    const [carregando, setCarregando] = useState(true);

    const buscarPersonagens = async (numeroDaPagina) => {
        setCarregando(true);
        const toastId = toast.loading('Carregando personagens...');

        try {
            const { data } = await axios.get(
                `https://rickandmortyapi.com/api/character?page=${numeroDaPagina}`,
                { headers: { Accept: 'application/json' } },
            );

            setPersonagens(data.results || []);
            setTotalDePaginas(data.info?.pages || 0);
            setPagina(numeroDaPagina);

            toast.success('Personagens carregados!', { id: toastId });
        } catch (error) {
            console.error('Erro detalhado:', error);
            toast.error('Erro ao carregar personagens.', { id: toastId });
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        buscarPersonagens(1);
    }, []);

    return (
        <div className="flex min-h-screen flex-col p-6">
            <header className="mb-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:pr-10">
                <h1 className="flex items-center gap-2 text-2xl font-bold sm:text-4xl">
                    <Users />
                    Personagens
                </h1>

                {totalDePaginas > 0 && (
                    <Pagination
                        simple
                        current={pagina}
                        pageSize={1}
                        total={totalDePaginas}
                        onChange={(page) => buscarPersonagens(page)}
                    />
                )}
            </header>

            {carregando ? (
                <div className="flex flex-1 items-center justify-center">
                    <Spin size="large" />
                </div>
            ) : (
                <div className="flex flex-wrap items-center justify-center gap-6">
                    {personagens.map((personagem) => (
                        <Card
                            key={personagem.id}
                            hoverable
                            className="w-full max-w-70"
                            cover={
                                <img
                                    src={personagem.image}
                                    alt={personagem.name}
                                    className="h-auto w-full rounded-t-lg object-cover"
                                />
                            }>
                            <Card.Meta
                                title={personagem.name}
                                description={`${personagem.status} - ${personagem.species}`}
                            />
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
