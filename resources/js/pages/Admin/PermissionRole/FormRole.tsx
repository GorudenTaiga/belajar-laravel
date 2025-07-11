import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
// import { Inertia } from '@inertiajs/inertia';
import { Head, useForm } from '@inertiajs/react';
// import { Visibility, VisibilityOff } from '@mui/icons-material';
// import FormControl from '@mui/material/FormControl';
// import IconButton from '@mui/material/IconButton';
// import InputAdornment from '@mui/material/InputAdornment';
// import InputLabel from '@mui/material/InputLabel';
// import OutlinedInput from '@mui/material/OutlinedInput';
import TextField from '@mui/material/TextField';

// import { useEffect, useState } from 'react';
import { useEffect } from 'react';

import { router, usePage } from '@inertiajs/react';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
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
    role?: {
        name: string;
        description: string;
        id: string;
        permissions : {
            id : number
        }[]
    };
    permissions?: {
        name: string;
        id: number;
    }[];
}

// const optionRole = [
// 	{ label: 'User', id: "1" },
// 	{ label: 'Superuser', id: "2" },
// ];

export default function FormRole({ aksi, role = { name: '', description: '', id: '', permissions : [] },  permissions: permissionLists = [{ name: '', id: 0 }] }: PageCreateType) {
    console.log(permissionLists);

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
        permissions: [] as number[],
    });

    // console.log(user)
    useEffect(() => {
        if (aksi == 'edit') {
            setData('description', role?.description);
            setData('id', role?.id);
            setData('name', role?.name);
            setData('permissions', role?.permissions?.map(data => data.id));

        }

        console.log(role);
    }, [role, setData, aksi]);

    const { flash } = usePage().props;
    console.log(flash);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        console.log('kesiniii');
        e.preventDefault();
        if (aksi == 'tambah') {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            // const { id, ...dataToSend } = data; // Destructure `id` if not needed for 'tambah'

            // post('/admin/users');
            post('/admin/roles', {
                onSuccess: () => {
                    // Callback ini akan dijalankan jika permintaan POST berhasil (status 2xx)
                    alert(`Role berhasil dibuat!`);
                    // reset(); // Mengatur ulang form setelah berhasil
                    // Contoh lain: Arahkan ke halaman daftar pengguna
                    // Inertia.visit('/admin/users');
                },
                onError: (errors) => {
                    // Callback ini akan dijalankan jika permintaan POST gagal
                    // Terutama untuk error validasi (status 422) atau error server (status 5xx)
                    console.error('Terjadi kesalahan saat membuat role:', errors);
                    alert('Gagal membuat role. Periksa kembali data Anda.');
                    // Objek `errors` akan berisi pesan validasi dari backend
                    // `errors` ini juga otomatis di-set ke state `errors` di useForm
                },
                onFinish: () => {
                    // Callback ini selalu dijalankan, baik berhasil atau gagal, setelah permintaan selesai
                    console.log('Permintaan selesai.');
                },
            });
        } else if (aksi == 'edit') {
            put(`/admin/roles/${data.id}`, {
                onSuccess: () => {
                    // Callback ini akan dijalankan jika permintaan POST berhasil (status 2xx)
                    alert('Role berhasil diubah!');
                    // reset(); // Mengatur ulang form setelah berhasil
                    // Contoh lain: Arahkan ke halaman daftar pengguna
                    router.visit('/admin/permissions/roles');
                },
                onError: (errors) => {
                    // Callback ini akan dijalankan jika permintaan POST gagal
                    // Terutama untuk error validasi (status 422) atau error server (status 5xx)
                    console.error('Terjadi kesalahan saat membuat role:', errors);
                    alert('Gagal mengubah role. Periksa kembali data Anda.');
                    // Objek `errors` akan berisi pesan validasi dari backend
                    // `errors` ini juga otomatis di-set ke state `errors` di useForm
                },
                onFinish: () => {
                    console.log('Permintaan selesai.');
                },
            });
        }
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>, permissionId: number) => {
        const isChecked = event.target.checked;

        const updatedPermissions = isChecked
            ? [...data.permissions, permissionId] // tambah
            : data.permissions.filter((id) => id !== permissionId); // hapus

        setData('permissions', updatedPermissions);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Users" />
            <main className="mx-10 my-7 rounded border border-gray-700 p-5">
                <div className="mb-5">
                    <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
                        {aksi == 'tambah' ? 'Create' : 'Edit'} Role
                    </Typography>
                    {/* <Typography variant="subtitle2" className="text-gray-400">
                                Manage system users and their access
                            </Typography> */}
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="flex justify-between">
                        <TextField
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            id="outlined-basic"
                            size="medium"
                            label="Role Name"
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
                        {/* <TextareaAutosize
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        minRows={3}
                        id="outlined-basic"
                        // size="medium"   
                        // label="Email Address"
                        // variant="outlined"
                        // sx={{width:'49%'}}
                    /> */}
                    </div>
                    <FormGroup className="mt-5">
                        <Typography sx={{ marginBottom: '10px' }}>
                            <strong>Set Permission</strong>
                        </Typography>
                        {/* <div className=''> */}
                        {permissionLists?.map((permission) => (
                            <FormControlLabel
                                key={permission.id}
                                control={
                                    <Checkbox
                                        onChange={(e) => handleChange(e, permission.id)}
                                        checked={data.permissions.includes(permission.id)}
                                        inputProps={{ 'aria-label': 'controlled' }}
                                    />
                                }
                                label={permission.name}
                            />
                        ))}
                        {/* </div> */}
                    </FormGroup>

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
