import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
// import { Inertia } from '@inertiajs/inertia';
import { Head, useForm } from '@inertiajs/react';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import TextField from '@mui/material/TextField';
import { useEffect, useState } from 'react';

import { router, usePage } from '@inertiajs/react';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Autocomplete from '@mui/material/Autocomplete';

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
        title: 'Create User',
        href: '/users/create',
    },
];

interface PageCreateType {
    aksi: string;
    user?: {
        name: string;
        email: string;
        id: string;
        role : number
    };
    roleList? : {
        name : string,
        id : number
    }[]
}

// const optionRole = [
// 	{ label: 'User', id: "1" },
// 	{ label: 'Superuser', id: "2" },
// ];

export default function PageCreate({ aksi, user = { name: '', email: '', id: '', role : 0 }, roleList = [{name : '', id : 0}] }: PageCreateType) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    console.log(roleList);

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
        email: '',
        password: '', // Still initialize these for form control
        password_confirmation: '', // Still initialize these for form control
        role: 0, //1 = USER, 2 = SUPERUSER
        force_password_change: false,
        disable_account: false,
    });

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    // console.log(user)
    useEffect(() => {
        if (aksi == 'edit') {
            setData('email', user?.email);
            setData('id', user?.id);
            setData('name', user?.name);
            setData('role', user?.role);
        }

        console.log(user);
    }, [user, setData, aksi]);

    const { flash } = usePage().props;
    console.log(flash);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (aksi == 'tambah') {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { id, ...dataToSend } = data; // Destructure `id` if not needed for 'tambah'

            // post('/admin/users');
            post('/admin/users', {
                onSuccess: () => {
                    // Callback ini akan dijalankan jika permintaan POST berhasil (status 2xx)
                    alert(`Pengguna berhasil dibuat!`);
                    // reset(); // Mengatur ulang form setelah berhasil
                    // Contoh lain: Arahkan ke halaman daftar pengguna
                    // Inertia.visit('/admin/users');
                },
                onError: (errors) => {
                    // Callback ini akan dijalankan jika permintaan POST gagal
                    // Terutama untuk error validasi (status 422) atau error server (status 5xx)
                    console.error('Terjadi kesalahan saat membuat pengguna:', errors);
                    alert('Gagal membuat pengguna. Periksa kembali data Anda.');
                    // Objek `errors` akan berisi pesan validasi dari backend
                    // `errors` ini juga otomatis di-set ke state `errors` di useForm
                },
                onFinish: () => {
                    // Callback ini selalu dijalankan, baik berhasil atau gagal, setelah permintaan selesai
                    console.log('Permintaan selesai.');
                },
            });
        } else if (aksi == 'edit') {

            put(`/admin/users/${data.id}`, {
                onSuccess: () => {
                    // Callback ini akan dijalankan jika permintaan POST berhasil (status 2xx)
                    alert('Pengguna berhasil diubah!');
                    // reset(); // Mengatur ulang form setelah berhasil
                    // Contoh lain: Arahkan ke halaman daftar pengguna
                    router.visit('/users');
                },
                onError: (errors) => {
                    // Callback ini akan dijalankan jika permintaan POST gagal
                    // Terutama untuk error validasi (status 422) atau error server (status 5xx)
                    console.error('Terjadi kesalahan saat membuat pengguna:', errors);
                    alert('Gagal mengubah pengguna. Periksa kembali data Anda.');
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
                <div className="mb-5">
                    <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
                        {aksi == 'tambah' ? 'Create' : 'Edit'} Users
                    </Typography>
                    {/* <Typography variant="subtitle2" className="text-gray-400">
                                Manage system users and their access
                            </Typography> */}
                </div>
                <form onSubmit={handleSubmit}>
                    <div className='flex justify-between'>
                    <TextField
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        id="outlined-basic"
                        size="medium"
                        label="Legal Name"
                        variant="outlined"
                        sx={{width:'49%'}}
                    />
                    <TextField
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        id="outlined-basic"
                        size="medium"
                        label="Email Address"
                        variant="outlined"
                        sx={{width:'49%'}}
                    />
                    </div>
                    <div style={{ display: `${aksi == 'edit' ? 'none' : 'flex'}`, justifyContent:'space-between',marginTop : '25px' }}>
                        <FormControl className='w-[49%]' variant="outlined">
                            <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                            <OutlinedInput
                                id="outlined-adornment-password"
                                type={showPassword ? 'text' : 'password'}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label={showPassword ? 'hide the password' : 'display the password'}
                                            onClick={handleClickShowPassword}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                }
                                label="Password"
                            />
                        </FormControl>
                        <FormControl className='w-[49%]' variant="outlined">
                            <InputLabel htmlFor="outlined-adornment-confirm-password">Confirm Password</InputLabel>
                            <OutlinedInput
                                id="outlined-adornment-confirm-password"
                                type={showConfirmPassword ? 'text' : 'password'}
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                // sx={{ mb: 2, border: '1px solid white' }}
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label={showConfirmPassword ? 'hide the password' : 'display the password'}
                                            onClick={() => setShowConfirmPassword((show) => !show)}
                                            edge="end"
                                        >
                                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                }
                                label="Confirm Password"
                            />
                        </FormControl>
                    </div>
                    <div style={{display : `${aksi == 'edit' ? 'none' : ''}`}}>
                        {/* <Autocomplete
                            fullWidth
                            size="medium"
                            className="mt-6 mb-10"
                            options={optionRole}
                            getOptionLabel={(option) => option.label}
                            value={optionRole.find((option) => option.id === data.role) || null}
                            onChange={(event, newValue) => {
                                setData('role', newValue?.id ?? '');
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Pilih Role"
                                />
                            )}
                        /> */}
                        <Autocomplete
                            fullWidth
                            size="medium"
                            className="mt-6 mb-10"
                            options={roleList}
                            getOptionLabel={(option) => option.name}
                            value={roleList.find((option) => option.id === data.role) || null}
                            // onChange={(event, newValue) => {
                            //     setData('role', parseInt(newValue?.id) ?? '');
                            // }}
                            onChange={(event, newValue) => {
                                if (newValue && newValue.id !== undefined) {
                                    setData('role', newValue.id); // Directly assign the number
                                } else {
                                    setData('role', 0); // Provide a default numeric value (e.g., 0) if no value is selected
                                }
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Pilih Role"
                                />
                            )}
                        />
                    </div>
                    <div className='float-right mt-5'>
                    <Button
                        variant="outlined"
                        color="error"
                        onClick={() => router.visit('/users')}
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
