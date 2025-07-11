import AppLayout from '@/layouts/app-layout'
import { BreadcrumbItem } from '@/types'
import Button from '@mui/material/Button'
import { Head } from '@inertiajs/react'
// import { Head } from '@inertiajs/react'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { Delete } from '@mui/icons-material'
import Typography from '@mui/material/Typography'
// import React, { useState } from 'react'

type typeLog = {
  id?: number
  login_at: string
  logout_at_diff?: string
  username?: string
  device_info?: string
  status?: boolean[]
  login_diff: string
}

const column: GridColDef[] = [
  {
    field: 'id', headerName: 'ID', width: 70
  },
  {
    field: 'username', headerName: 'Username', width: 140
  },
  {
    field: 'device_info', headerName: 'Device Info', width: 140
  },
  {
    field: 'login_diff', headerName: 'Login At', width: 120
  },
  {
    field: 'logout_at_diff', headerName: 'Logout At', width: 120
  },
  {
    field: 'status', headerName: 'Status', width: 90
  }, 
  {
    field: 'action', headerName: 'Action', width: 130, renderCell: (params) => {
    console.log("🚀 ~ params:", params)
      return (
        <Stack direction='row' spacing={1}>
          <a href={'/logout/device/' + params.row.id}>
            <Button
              variant='contained'
              color='error'
              size='medium'
              startIcon={<Delete fontSize='small' className='text-red mr-0' style={{ marginRight: '0px' }} />}
            >
              Logout
            </Button>
          </a>
        </Stack>
      )
    }
  }
]

interface loginLog {
  loginHistory?: typeLog[]
};

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Login History',
    href: '/login-history'
  }
]

function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const interval: { [key: string]: number } = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
  };

  for (const [unit, value] of Object.entries(interval)) {
    const count = Math.floor(seconds / value);
    if (count >= 1) {
      return `${count} ${unit}${count > 1 ? "s" : ""} ago`;
    }
  }

  return 'Just now';
}

export default function IndexAuditPage({loginHistory}: loginLog) {
  const paginationModel = { page: 0, pageSize: 5 }
  // const [loginAt, setLoginAt] = useState('');
  loginHistory?.map((value) => {
    // value.login_at = new Date().valueOf() - new Date(value.login_at).valueOf();
    // const rtf1 = new Intl.RelativeTimeFormat("en", { style: 'short' });
    // const a = parseFloat(value.login_at.replace(/,/g, ''))
    // value.login_at = rtf1.format(-Math.floor(a), 'quarters')
    // if (Date.prototype.getTime() === undefined) {
    //   Date.prototype.getTime() = function() {
    //     return this.getTime() - (this.getTimezoneOffset() * 60000);
    //   };
    // }
    
    // setInterval(() => {
    //   setLoginAt(timeAgo(value.login_at));
    //   value.login_diff = loginAt;
    // }, 1000)
    value.login_diff = timeAgo(value.login_at);
  });
  
  console.log(loginHistory)
  
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title='Login History' />
      <main className='mx-10 my-7 rounded border border-gray-700'>
        <div className="justify-between p-7">
          <Typography variant='h5' sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
            Login History
          </Typography>
          <Typography variant='subtitle2' className='text-gray-400'>
            View and monitor login history
          </Typography>
        </div>
        <Paper className='bg-black p-5'>
          <DataGrid
            rows={loginHistory}
            columns={column}
            initialState={{ pagination: { paginationModel }, sorting: {sortModel: [{field: 'id', sort: 'asc'}]} }}
            checkboxSelection
          />
        </Paper>
      </main>
    </AppLayout>
  )
}
