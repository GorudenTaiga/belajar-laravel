import { type BreadcrumbItem } from '@/types'
import AppLayout from '@/layouts/app-layout'
import React from 'react'
import { Head } from '@inertiajs/react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import { DataGrid, GridColDef } from '@mui/x-data-grid'

type TAudit = {
    data: auditRows[]
}

type userType = {
    name?: string,
    email?: string
}

type auditRows = {
    id: number,
    event: string,
    auditable_id: string,
    new_values: userType,
    old_values: TOldValue
    updated_at: string,
    auditable_type: string
}

type TOldValue = {
    name?: string
    email?: string
}

type parentType = {
    audits: TAudit
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Audit',
        href: '/admin/audits'
    }
]



const columns: GridColDef<auditRows>[] = [
    { field: 'id', headerName: 'ID', width: 90 },
    {
        field: 'updated_at', headerName: 'Date', width: 500, valueGetter: (value, row) => `${new Date(row.updated_at).toString()}` 
    },
    {
        field: 'event',
        headerName: 'Event',
        width: 150,
        renderCell: (params) => {
            return (
                <div>
                    {params.row.event && (
                        <span className={`font-semibold ${params.row.event.toLocaleUpperCase() == 'UPDATED' ? 'text-yellow-400 bg-yellow-800 p-2 rounded-[10px]' : ''} ${params.row.event.toUpperCase() == 'CREATED' ? 'text-green-400 bg-green-800 p-2 rounded-[10px]' : ''} ${params.row.event.toUpperCase() == 'DELETED' ? 'text-red-400  bg-red-800 p-2 rounded-[10px]' : ''}`}>{ params.row.event.toLocaleUpperCase() }</span>
                    )}
                </div>
            )
        },
        // valueGetter: (value, row) => `${row.event.toLocaleUpperCase()} | ${row.new_values.name}`
    },
    {
        field: 'new_values',
        headerName: 'New Update',
        width: 200,
        valueGetter: (value, row) => `${row.new_values.name || row.new_values.email ? `${row.new_values.name ? 'Nama : ' + row.new_values.name : ''}${row.new_values.name && row.new_values.email ? ' | ' : ''}${row.new_values.email ? 'Email : ' + row.new_values.email : ''}` : '-'}`
    },
    {
        field: 'old_values',
        headerName: 'Old Update',
        width: 200,
        valueGetter: (value, row) => `${row.old_values.name || row.old_values.email ? `${row.old_values.name ? 'Nama : ' + row.old_values.name : ''}${row.old_values.name && row.old_values.email ? ' | ' : ''}${row.old_values.email ? 'Email : ' + row.old_values.email : ''}` : '-'}`
    },
    {
        field: 'auditable_type',
        headerName: 'Affected Model',
        width: 130
    }
];


export default function IndexAuditPage({audits}: parentType) {
    console.log("🚀 ~ IndexAuditPage ~ audits:", audits.data[0])
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title='Audit' />
            <main className='mx-10 my-7 rounded border border-gray-700'>
                <div className="justify-between p-7">
                    <Typography variant='h5' sx={{ fontWeight: 'bold', marginBottom: '5px' }}>
                        Audit Log
                    </Typography>
                    <Typography variant="subtitle2" className='text-gray-400'>
                        View and monitor system activities
                    </Typography>
                </div>
                <Paper className='bg-black p-5'>
                    <DataGrid
                        rows={audits.data}
                        columns={columns}
                    />
                </Paper>
            </main>
        </AppLayout>
    )
}
