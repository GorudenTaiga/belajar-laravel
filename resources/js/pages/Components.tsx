
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Components',
        href: '/Components',
    },
];

// interface udin {
//     bio: bio
// }

type bio = {
    nama: string
    umur?: number
}

export default function Components() {
    const [count, setCount] = useState<bio[]>([]);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Components" />
            <section className='flex'>
                <main className='w-[75%]'>
                    <button onClick={() => setCount(prev => [...prev, {nama: 'Udin'}])}>Tambah</button>
                    <button>Kurang</button>
                    {count && count.map((value, index) => (
                        <div key={index}>
                            <h1>Nama : {value.nama}</h1>
                            <h1>Umur : {value.umur}</h1>
                        </div>
                    ))}
                </main>
                <aside className='w-[25%]'>Sidebar</aside>
            </section>
        </AppLayout>
    );
}
