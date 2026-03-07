import { Head, usePage } from '@inertiajs/react';
import { TransactionDialog } from '@/pages/Dialog/transaction-create-dialog';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Home',
        href: dashboard(),
    },
];

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div>
                <div className="flex items-center justify-between gap-4 overflow-x-auto rounded-xl p-4">
                    <div>
                        <h1 className="text-2xl font-semibold">
                            Hi {auth.user.name}
                        </h1>
                        <p className="text-sm text-gray-400">
                            Let’s check where your money’s going and growing.
                        </p>
                    </div>
                    <TransactionDialog />
                </div>
                <div></div>
            </div>
        </AppLayout>
    );
}
