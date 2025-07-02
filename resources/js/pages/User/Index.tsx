import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useState } from 'react';
import Stack from '@mui/material/Stack';
// import { DeleteIcon, EditIcon } from 'lucide-react';

import { Edit, Delete } from '@mui/icons-material';

const columns: GridColDef[] = [
    { field: 'name', headerName: 'Name', width: 200 },
    { field: 'email', headerName: 'Email', width: 200 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: (params) => {
        return (
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              color="primary"
              size="medium"
              startIcon={<Edit />}
            //   onClick={() => handleEditClick(params.row.id)}
            >
              
            </Button>
            <Button
              variant="contained"
              color="error"
              size="medium"
              startIcon={<Delete fontSize="small"
											className="text-red mr-0" style={{marginRight:'0px'}} />}
            //   onClick={() => handleDeleteClick(params.row.id)}
            >
              
            </Button>
          </Stack>
        );
      },
    }

];

const rows = [
    { id: 1, email: 'Snow', name: 'Jon', age: 35 },
    { id: 2, email: 'Lannister', name: 'Cersei', age: 42 },
    { id: 3, email: 'Lannister', name: 'Jaime', age: 45 },
    { id: 4, email: 'Stark', name: 'Arya', age: 16 },
    { id: 5, email: 'Targaryen', name: 'Daenerys', age: null },
    { id: 6, email: 'Melisandre', name: null, age: 150 },
    { id: 7, email: 'Clifford', name: 'Ferrara', age: 44 },
    { id: 8, email: 'Frances', name: 'Rossini', age: 36 },
    { id: 9, email: 'Roxie', name: 'Harvey', age: 65 },
];

const paginationModel = { page: 0, pageSize: 5 };

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User',
        href: '/users',
    },
];

interface userType{
    userList : typeUser[]
}

type typeUser = {
    name? : string,
    email? : string
}

export default function Users({userList} : userType) {
    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <>
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Manage Users" />
                <main>
                    <div className="flex">
                        <div>
                            <h1>Users</h1>
                            <p>Manage system users and their access</p>
                        </div>
                        <button onClick={handleClickOpen}>Add User</button>
                    </div>
                    <Paper sx={{ height: 400, width: '100%' }}>
                        <DataGrid
                            rows={userList}
                            columns={columns}
                            initialState={{ pagination: { paginationModel } }}
                            pageSizeOptions={[5, 10]}
                            // checkboxSelection
                            sx={{ border: 0 }}
                        />
                    </Paper>
                </main>
            </AppLayout>
            <Dialog open={open} onClose={handleClose} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
                <DialogTitle id="alert-dialog-title">{"Use Google's location service?"}</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        Let Google help apps determine location. This means sending anonymous location data to Google, even when no apps are running.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Disagree</Button>
                    <Button onClick={handleClose} autoFocus>
                        Agree
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
