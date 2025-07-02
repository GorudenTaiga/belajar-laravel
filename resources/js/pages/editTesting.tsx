import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AppLayout from "@/layouts/app-layout";
import { type BreadcrumbItem } from "@/types";
import { Head, useForm } from "@inertiajs/react";
import { LoaderCircle } from "lucide-react";
import { FormEventHandler } from "react";


const breadcrumb: BreadcrumbItem[] = [
    {
        title: 'Testing',
        href: '/testing/edit/*'
    }
];

type RegisterForm = {
    nama: string
};

export default function Testing({ items }: {
    items: {
        id: number
        nama: string
    }
}) {
    
    const { data, setData, put, processing, errors } = useForm<Required<RegisterForm>>({
        nama: items.nama
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(`/update/testing/${items.id}`);
    }

    console.log(items);
    console.log(data);
    return (
        <AppLayout breadcrumbs={breadcrumb}>
            <Head title="Testing" />
            <div>
                <p>Ini cuman testing doang</p>
                {/* <p>{ items }</p> */}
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
            <br />
            <br />
            <div>
            </div>
        </AppLayout>
    )
}