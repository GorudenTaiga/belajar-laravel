import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import TextField from '@mui/material/TextField';
import { useEffect } from 'react';

import { router, usePage } from '@inertiajs/react';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

// interface UserFormData {
//     id: string;
//     name: string;
//     email: string;
//     password?: string; // Make password optional since it's not always sent
//     password_confirmation?: string; // Make password_confirmation optional
//     role: number;
//     force_password_change: boolean;
//     // The index signature is necessary for `useForm`'s internal type constraints.
//     // We'll be more specific if possible, but `any` is often needed for flexibility.
//     [key: string]: string | number | boolean | null;
// }

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Role',
        href: '/admin/permissions/roles/create',
    },
];

interface PageCreateType {
    aksi: string;
    Permission?: {
        name: string;
        description: string;
        id: string;
    };
}

export default function FormPermission({ aksi, Permission = { name: '', description: '', id: '' } }: PageCreateType) {
    const {
        data,
        setData,
        post,
        put,
        processing,
        // reset,
    } = useForm({
        id: '',
        name: '',
        description: '',
    });

    // console.log(user)
    useEffect(() => {
        if (aksi == 'edit') {
            setData('description', Permission?.description);
            setData('id', Permission?.id);
            setData('name', Permission?.name);
        }

        console.log(Permission);
    }, [Permission, setData, aksi]);

    const { flash } = usePage().props;
    console.log(flash);

    const ValidatePermissionName = (permissionName : string) => {
        if (!permissionName) {
            return "Nama permission tidak boleh kosong.";
        }

        // Regex: Hanya huruf kecil/besar dan hyphen. Format: resource-action
        // ^: awal string, $: akhir string
        // [a-zA-Z-]+: satu atau lebih huruf atau hyphen
        // Hyphen harus di antara kata-kata, tidak di awal atau akhir
        const regex = /^[a-zA-Z]+(-[a-zA-Z]+)*$/;

        if (!regex.test(permissionName)) {
            return "Nama permission harus mengandung hanya huruf dan hyphen dalam format: resource-action (misalnya: user-read, product-create).";
        }

        return null; // Mengembalikan null jika valid
        };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        console.log('kesiniii');
        e.preventDefault();

        const checkNamePermission = ValidatePermissionName(data.name);
        if(checkNamePermission != null){
            alert(checkNamePermission);
            return
        }

        if (aksi == 'tambah') {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            // const { id, ...dataToSend } = data; // Destructure `id` if not needed for 'tambah'

            // post('/admin/users');
            post('/admin/permissions', {
                onSuccess: () => {
                    // Callback ini akan dijalankan jika permintaan POST berhasil (status 2xx)
                    alert(`Permission berhasil dibuat!`);
                    // reset(); // Mengatur ulang form setelah berhasil
                    // Contoh lain: Arahkan ke halaman daftar pengguna
                    // Inertia.visit('/admin/users');
                    router.visit('/admin/permissions/roles');
                },
                onError: (errors) => {
                    // Callback ini akan dijalankan jika permintaan POST gagal
                    // Terutama untuk error validasi (status 422) atau error server (status 5xx)
                    console.error('Terjadi kesalahan saat membuat Permission:', errors);
                    alert('Gagal membuat Permission. Periksa kembali data Anda.');
                    // Objek `errors` akan berisi pesan validasi dari backend
                    // `errors` ini juga otomatis di-set ke state `errors` di useForm
                },
                onFinish: () => {
                    // Callback ini selalu dijalankan, baik berhasil atau gagal, setelah permintaan selesai
                    console.log('Permintaan selesai.');
                },
            });
        } else if (aksi == 'edit') {
            put(`/admin/permissions/${data.id}`, {
                onSuccess: () => {
                    // Callback ini akan dijalankan jika permintaan POST berhasil (status 2xx)
                    alert('Permission berhasil diubah!');
                    // reset(); // Mengatur ulang form setelah berhasil
                    // Contoh lain: Arahkan ke halaman daftar pengguna
                    router.visit('/admin/permissions/roles');
                },
                onError: (errors) => {
                    // Callback ini akan dijalankan jika permintaan POST gagal
                    // Terutama untuk error validasi (status 422) atau error server (status 5xx)
                    console.error('Terjadi kesalahan saat membuat Permission:', errors);
                    alert('Gagal mengubah Permission. Periksa kembali data Anda.');
                    // Objek `errors` akan berisi pesan validasi dari backend
                    // `errors` ini juga otomatis di-set ke state `errors` di useForm
                },
                onFinish: () => {
                    console.log('Permintaan selesai.');
                },
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Users" />
            <main className="mx-10 my-7 rounded border border-gray-700 p-5">
                <div className="mb-8">
                    <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
                        {aksi == 'tambah' ? 'Create' : 'Edit'} Permission
                    </Typography>
                    <Typography variant="subtitle2" className="text-gray-400">
                        * Permission name must contain only letters and hyphens in format: resource-action
                    </Typography>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="flex justify-between">
                        <TextField
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            id="outlined-basic"
                            size="medium"
                            label="Permission Name"
                            variant="outlined"
                            sx={{ width: '49%' }}
                        />
                        <TextField
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            id="outlined-basic"
                            size="medium"
                            label="Description"
                            variant="outlined"
                            sx={{ width: '49%' }}
                        />
                    </div>

                    <div className="float-right mt-5">
                        <Button
                            variant="outlined"
                            color="error"
                            onClick={() => router.visit('/admin/permissions/roles')}
                            sx={{ marginRight: '10px' }}
                            disabled={processing}
                        >
                            Back
                        </Button>
                        <Button variant="contained" color="primary" type="submit" className="font-bold" disabled={processing}>
                            Submit
                        </Button>
                    </div>
                </form>
            </main>
        </AppLayout>
    );
}
