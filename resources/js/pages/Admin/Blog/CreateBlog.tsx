import AppLayout from '@/layouts/app-layout'
import { type BreadcrumbItem } from '@/types'
import { Head } from '@inertiajs/react'
import Paper from '@mui/material/Paper'
import React from 'react'

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Blog',
        href: '/admin/createBlog'
    }
]

export default function CreateBlog() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title='Create Blog' />
            <main>
            </main>
        </AppLayout>
    )
}
