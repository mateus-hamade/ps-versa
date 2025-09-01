import { NavFooter } from "@/components/nav-footer"
import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { dashboard } from "@/routes"
import { type NavItem } from "@/types"
import { Link } from "@inertiajs/react"
import { Files, Home, LayoutGrid, Share2, TrendingUp, Undo2 } from "lucide-react"

const mainNavItems: NavItem[] = [
    {
        title: "Painel",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "Distribuições",
        href: "/distributions",
        icon: Share2,
    },
    {
        title: "Devoluções",
        href: "/devolutions",
        icon: Undo2,
    },
    {
        title: "Instituições",
        href: "/institutions",
        icon: Home,
    }
]

const footerNavItems: NavItem[] = [
    {
        title: "Relatórios",
        href: "https://github.com/laravel/react-starter-kit",
        icon: TrendingUp
    },
]

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="default" asChild>
                            <Link href={dashboard()} prefetch
                                className="flex items-center gap-2 font-bold text-xl text-cyan-600"
                            >
                                <Files className="h-4 w-4" />
                                <span>SiDOC</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    )
}
