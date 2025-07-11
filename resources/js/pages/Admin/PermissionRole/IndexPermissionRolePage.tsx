import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid'; // Import GridColDef and GridRenderCellParams

import { useState } from 'react';

import { Delete, Edit, LockPerson, ManageAccounts } from '@mui/icons-material';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
// import { Lock } from 'lucide-react';
import ModalConfirmHapus from './ModalConfirmHapus';
// import ModalConfirmHapus from './ModalConfirmHapus';

type RolesRowType = {
    id: number;
    name: string;
    email: string;
    created_id: string;
};

type PermissionsRowType = {
    id: number;
    name: string;
    created_id: string;
    is_protected: boolean;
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
                        disabled={[1, 2].includes(params.row.id)}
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
                        disabled={[1, 2].includes(params.row.id)}
                    >
                        <Delete />
                    </IconButton>
                </Stack>
            );
        },
    },
];

const ColumnsPermissionTable = ({ setOpen, setIdHapus }: ColumnsProps): GridColDef<PermissionsRowType>[] => [
    { field: 'name', headerName: 'PERMISSION NAME', flex: 1 },
    {
        field: 'actions',
        headerName: 'ACTIONS',
        width: 150,
        sortable: false,
        filterable: false,
        // Use GridRenderCellParams for accurate typing of `params`
        renderCell: (params: GridRenderCellParams<PermissionsRowType>) => {
            return (
                <Stack direction="row" spacing={1}>
                    <IconButton
                        onClick={() => router.visit(`/admin/permissions/${params.row.id}/edit`)}
                        color="primary"
                        className="text-blue-700"
                        aria-label="Edit"
                        disabled={params.row.is_protected}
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
                        disabled={params.row.is_protected}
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
    permissions: permissionsType[];
}

type permissionsType = {
    name: string;
    id: string;
    is_protected: boolean;
    created_at: string;
};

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

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export default function RolePermissionPage({ roles, permissions }: rolesProps) {
    const [open, setOpen] = useState(false);
    const [idHapus, setIdHapus] = useState(0);

    const [value, setValue] = useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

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
        destroy(`/admin/permissions/${idHapus}`); // Ensure this route is correct for deleting users
        setOpen(false);
    };

    return (
        <>
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Roles & Permission" />
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                        <Tab icon={<ManageAccounts />} iconPosition="start" label="Roles" {...a11yProps(0)} />
                        <Tab icon={<LockPerson />} iconPosition="start" label="Permissions" {...a11yProps(1)} />
                    </Tabs>
                </Box>

                {/* ROLES */}
                <CustomTabPanel value={value} index={0}>
                    <main className="mx-4 my-4 rounded border border-gray-700">
                        <div className="flex items-center justify-between p-7">
                            <div>
                                <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
                                    Roles
                                </Typography>
                                <Typography variant="subtitle2" className="text-gray-400">
                                    Define roles and their permissions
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
                </CustomTabPanel>

                {/* PERMISSIONS */}
                <CustomTabPanel value={value} index={1}>
                    <main className="mx-4 my-4 rounded border border-gray-700">
                        <div className="flex items-center justify-between p-7">
                            <div>
                                <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
                                    Permissions
                                </Typography>
                                <Typography variant="subtitle2" className="text-gray-400">
                                    Manage individual permissions
                                </Typography>
                            </div>
                            <a href="/admin/permissions/create-permission">
                                <button className="cursor-pointer rounded border border-gray-500 bg-gray-600 px-4 py-2 hover:bg-gray-900">
                                    Add Permission
                                </button>
                            </a>
                        </div>
                        {/* <Paper sx={{ height: 400, width: '100%' }}> */}
                        <Paper className="bg-black p-5">
                            <DataGrid
                                rows={permissions}
                                // Pass an object with the onDelete callback to the Columns function
                                columns={ColumnsPermissionTable({ setIdHapus, setOpen })}
                                initialState={{ pagination: { paginationModel } }}
                                pageSizeOptions={[10, 20, 50]}
                                sx={{ borderRadius: '10px' }}
                                disableRowSelectionOnClick
                            />
                        </Paper>
                    </main>
                </CustomTabPanel>
            </AppLayout>
            <ModalConfirmHapus handleDeleteRole={handleDeleteRole} open={open} setOpen={setOpen} />
        </>
    );
}
