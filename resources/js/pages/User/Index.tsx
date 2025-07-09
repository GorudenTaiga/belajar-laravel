import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
<<<<<<< HEAD
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid'; // Import GridColDef and GridRenderCellParams
import { useState } from 'react';
=======
// import { DeleteIcon, EditIcon } from 'lucide-react';
>>>>>>> d526f95080b1dfe78205b987df79f870cb253783

import { Delete, Edit } from '@mui/icons-material';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ModalConfirmHapus from './ModalConfirmHapus';

type UserRowType = {
    id: string;
    name: string;
    email: string;
    created_id: string;
};

type ColumnsProps = {
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setIdHapus: React.Dispatch<React.SetStateAction<string>>;
};

// --- Columns Definition Function ---
// Now `Columns` takes an object with an `onDelete` property.
const Columns = ({ setOpen, setIdHapus }: ColumnsProps): GridColDef<UserRowType>[] => [
    { field: 'name', headerName: 'NAME', width: 300 },
    { field: 'email', headerName: 'EMAIL', width: 250 },
    { field: 'created_at_formatted', headerName: 'CREATED AT', width: 200 },
    {
        field: 'actions',
        headerName: 'ACTIONS',
        width: 150,
        sortable: false,
        filterable: false,
        // Use GridRenderCellParams for accurate typing of `params`
        renderCell: (params: GridRenderCellParams<UserRowType>) => {
            return (
                <Stack direction="row" spacing={1}>
                    <IconButton
                        onClick={() => router.visit(`admin/users/${params.row.id}`)}
                        color="primary"
                        className="text-blue-700"
                        aria-label="Edit"
                    >
                        <Edit />
                    </IconButton>
                    <IconButton
                        onClick={() => {
                            setIdHapus(params.row.id);
                            setOpen(true);
                        }}
                        color="error"
                        className="text-blue-700"
                        aria-label="Edit"
                    >
                        <Delete />
                    </IconButton>
                </Stack>
            );
        },
    },
];

const paginationModel = { page: 0, pageSize: 10 };

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User',
        href: '/users',
    },
];

// Interface for the component's props. userList now uses UserRowType.
interface UserProps {
    userList: UserRowType[];
}

interface UserFormData {
    id: string;
    name: string;
    email: string;
    password?: string; // Make password optional since it's not always sent
    password_confirmation?: string; // Make password_confirmation optional
    role: number;
    force_password_change: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
}

export default function Users({ userList }: UserProps) {
    const [open, setOpen] = useState(false);
    const [idHapus, setIdHapus] = useState('');

    // const { flash } = usePage().props;

    const { delete: destroy } = useForm<UserFormData>({
        id: '',
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 2,
        force_password_change: false,
    });

    // The actual function that performs the delete operation.
    // const handleDeleteUser = (id: string) => {
    const handleDeleteUser = () => {
        destroy(`/admin/users/${idHapus}`); // Ensure this route is correct for deleting users
        setOpen(false);
    };

    return (
        <>
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Manage Users" />
                <main className="mx-10 my-7 rounded border border-gray-700">
                    <div className="flex items-center justify-between p-7">
                        <div>
                            <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
                                Users
                            </Typography>
                            <Typography variant="subtitle2" className="text-gray-400">
                                Manage system users and their access
                            </Typography>
                        </div>
                        <a href="/admin/users/create">
                            <button className="cursor-pointer rounded border border-gray-500 bg-gray-600 px-4 py-2 hover:bg-gray-900">
                                Add User
                            </button>
                        </a>
                    </div>
                    {/* <Paper sx={{ height: 400, width: '100%' }}> */}
                    <Paper className="bg-black p-5">
                        <DataGrid
                            rows={userList}
                            // Pass an object with the onDelete callback to the Columns function
                            columns={Columns({ setIdHapus, setOpen })}
                            initialState={{ pagination: { paginationModel } }}
                            pageSizeOptions={[10, 20, 50]}
                            sx={{ borderRadius: '10px' }}
                            disableRowSelectionOnClick
                        />
                    </Paper>
                </main>
            </AppLayout>
            <ModalConfirmHapus handleDeleteUser={handleDeleteUser} open={open} setOpen={setOpen} />
        </>
    );
}
