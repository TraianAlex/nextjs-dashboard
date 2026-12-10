import NexusmodeLogo from '@/app/ui/nexusmode-logo';
import SignupForm from '@/app/ui/signup-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign up',
};

export default function SignupPage() {
  return (
    <main className='flex items-center justify-center md:h-screen'>
      <div className='relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-32'>
        <div className='flex h-20 w-full items-end rounded-lg bg-slate-900 p-3 md:h-36'>
          <div className='w-32 text-white md:w-36'>
            <NexusmodeLogo />
          </div>
        </div>
        <SignupForm />
      </div>
    </main>
  );
}
