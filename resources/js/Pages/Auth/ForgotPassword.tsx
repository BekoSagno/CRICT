import InputError from '@/Components/InputError';
import AuthLayout from '@/Layouts/AuthLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Loader2, Mail } from 'lucide-react';
import { FormEventHandler } from 'react';

const inputClass =
    'w-full rounded-xl border-2 border-gray-200 py-3 pl-11 pr-4 text-sm font-medium text-crict-black transition placeholder:text-gray-400 focus:border-crict-blue focus:outline-none focus:ring-4 focus:ring-crict-blue/10';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <AuthLayout
            heading="Mot de passe oublié"
            subtitle="Indiquez votre e-mail pour recevoir un lien de réinitialisation."
        >
            <Head title="Mot de passe oublié" />

            {status && (
                <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500"
                    >
                        Adresse e-mail
                    </label>
                    <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            autoComplete="username"
                            autoFocus
                            required
                            placeholder="admin@crict.gov.gn"
                            className={inputClass}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                    </div>
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="btn-primary w-full !py-3.5 text-base disabled:opacity-60"
                >
                    {processing ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
                    Envoyer le lien
                </button>

                <p className="text-center text-sm font-semibold">
                    <Link
                        href={route('login')}
                        className="text-crict-blue transition hover:text-crict-blue-dark"
                    >
                        Retour à la connexion
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
