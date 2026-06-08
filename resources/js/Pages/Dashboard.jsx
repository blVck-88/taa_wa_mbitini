import AdminLayout from '@/Layouts/AdminLayout';

export default function Dashboard({ auth }) {
    return (
        <AdminLayout
            user={auth.user}
            header="Dashboard"
            title="Dashboard"
        >
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div className="p-6 text-gray-900">
                    <h3 className="text-lg font-medium">Welcome back, {auth.user.name}!</h3>
                    <p className="mt-2 text-gray-600">This is the central CMS dashboard. Select a module from the sidebar to start managing your community.</p>
                </div>
            </div>
        </AdminLayout>
    );
}
