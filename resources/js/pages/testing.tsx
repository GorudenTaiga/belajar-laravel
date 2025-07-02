import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

const breadcrumb: BreadcrumbItem[] = [
    {
        title: 'Testing',
        href: '/testing',
    },
];

type RegisterForm = {
    nama: string;
};

export default function Testing({
    items,
}: {
    items: {
        id: number;
        nama: string;
    }[];
}) {
    const { data, setData, post, processing, errors, reset } = useForm<Required<RegisterForm>>({
        nama: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('createTesting'), {
            onFinish: () => reset('nama'),
        });
    };

    console.log(items);
    return (
        <AppLayout breadcrumbs={breadcrumb}>
            <Head title="Testing" />
            <div>
                <p>Ini cuman testing doangs</p>
                {/* <p>{ items }</p> */}

<<<<<<< HEAD
                {items.map(({ id, nama }, index) => {
                    return (
                        <>
                            <p key={index}>{(index + 1) + '. ' + nama}  |  <button><a href={`/testing/edit/${id}`}>Edit</a></button> | <button><a href={`/delete/testing/${id}`}>Delete</a></button></p>
                        </>
                    )
=======
                {items.map(({ nama }, index) => {
                    return <p key={index}>{index + 1 + '. ' + nama}</p>;
>>>>>>> ccda4cd57cef09877b39fe33218b3e6fe9646d47
                })}
            </div>
            <br />
            <br />
            <div>
                <form onSubmit={submit}>
                    <Label htmlFor="nama">Nama</Label>
                    <Input
                        id="nama"
                        type="text"
                        required
                        value={data.nama}
                        tabIndex={1}
                        onChange={(e) => setData('nama', e.target.value)}
                        placeholder="Nama Testing"
                    />
                    <InputError message={errors.nama} />
                    <Button type="submit" disabled={processing}>
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        Submit
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}
