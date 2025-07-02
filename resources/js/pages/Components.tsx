import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Components',
        href: '/Components',
    },
];

export default function Components() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Components" />
            <section className='flex'>
                <main className='w-[75%]'>Hello World!</main>
                <aside className='w-[25%]'>Sidebar</aside>
            </section>
        </AppLayout>
    );
}
