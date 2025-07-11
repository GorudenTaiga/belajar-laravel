// import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
// import { FaHome } from 'react-icons/fa';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { HouseIcon, LayoutGrid, TimerIcon, TrendingUp, UserIcon, UserCog } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: HouseIcon,
    },
    {
        title: 'Components',
        href: '/components',
        icon: LayoutGrid,
    },
    {
        title: 'Users',
        href: '/users',
        icon: UserIcon,
    },
    {
        title: 'Login History',
        href: '/login-history',
        icon: TimerIcon
    },
    {
        title: 'User Audits',
        href: '/admin/audits',
        icon: TrendingUp
    },
    {
        title: 'User Access Management',
        href: '/admin/permissions/roles',
        icon: UserCog
    }
];

// const footerNavItems: NavItem[] = [
//     {
//         title: 'Repository',
//         href: 'https://github.com/laravel/react-starter-kit',
//         icon: Folder,
//     },
//     {
//         title: 'Documentation',
//         href: 'https://laravel.com/docs/starter-kits#react',
//         icon: BookOpen,
//     },
// ];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                {/* <NavFooter items={footerNavItems} className="mt-auto" /> */}
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
