import { PropsWithChildren } from 'react';
import AuthLayout from '@/Layouts/AuthLayout';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <AuthLayout heading="Espace sécurisé" subtitle="Administration CRICT">
            {children}
        </AuthLayout>
    );
}
