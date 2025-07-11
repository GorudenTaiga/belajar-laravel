import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid'; // Import GridColDef and GridRenderCellParams
import { useState } from 'react';

import { Delete, Edit } from '@mui/icons-material';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ModalConfirmHapus from './ModalConfirmHapus';
// import ModalConfirmHapus from './ModalConfirmHapus';

type RolesRowType = {    
    id: number;
    name: string;
    email: string;
    created_id: string;
};

type ColumnsProps = {
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setIdHapus: React.Dispatch<React.SetStateAction<number>>;
};

// --- Columns Definition Function ---
// Now `Columns` takes an object with an `onDelete` property.
const Columns = ({ setOpen, setIdHapus }: ColumnsProps): GridColDef<RolesRowType>[] => [
    { field: 'name', headerName: 'ROLE NAME', width: 300 },
    { field: 'users_count', headerName: 'USER COUNT', width: 250 },
    { field: 'created_at', headerName: 'CREATED AT', width: 200 },
    {
        field: 'actions',
        headerName: 'ACTIONS',
        width: 150,
        sortable: false,
        filterable: false,
        // Use GridRenderCellParams for accurate typing of `params`
        renderCell: (params: GridRenderCellParams<RolesRowType>) => {
            return (
                <Stack direction="row" spacing={1}>
                    <IconButton
                        onClick={() => router.visit(`/admin/roles/${params.row.id}/edit`)}
                        color="primary"
                        className="text-blue-700"
                        aria-label="Edit"
                        disabled={[1,2].includes(params.row.id)}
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
                        disabled={[1,2].includes(params.row.id)}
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
        title: 'Roles & Permission',
        href: '/admin/permissions/roles',
    },
];

// Interface for the component's props. userList now uses UserRowType.
interface rolesProps {
    roles: RolesRowType[];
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

export default function Users({ roles }: rolesProps) {
    const [open, setOpen] = useState(false);
    const [idHapus, setIdHapus] = useState(0);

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
    const handleDeleteRole = () => {
        destroy(`/admin/roles/${idHapus}`); // Ensure this route is correct for deleting users
        setOpen(false);
    };

    return (
        <>
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Roles & Permission" />
                <main className="mx-10 my-7 rounded border border-gray-700">
                    <div className="flex items-center justify-between p-7">
                        <div>
                            <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
                                User Access Management
                            </Typography>
                            <Typography variant="subtitle2" className="text-gray-400">
                                Manage user roles and permissions
                            </Typography>
                        </div>
                        <a href="/admin/permissions/create-roles">
                            <button className="cursor-pointer rounded border border-gray-500 bg-gray-600 px-4 py-2 hover:bg-gray-900">
                                Add Role
                            </button>
                        </a>
                    </div>
                    {/* <Paper sx={{ height: 400, width: '100%' }}> */}
                    <Paper className="bg-black p-5">
                        <DataGrid
                            rows={roles}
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
            <ModalConfirmHapus handleDeleteRole={handleDeleteRole} open={open} setOpen={setOpen} />
        </>
    );
}
