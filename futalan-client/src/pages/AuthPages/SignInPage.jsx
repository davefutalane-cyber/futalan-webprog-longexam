import { Link } from 'react-router-dom';
import Button from '../../components/Button';

const inputClasses =
  'mt-2 w-full rounded-2xl border border-[#8b6b1f]/30 bg-[#f8f4ea] px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-[#d4af37] focus:bg-white focus:ring-2 focus:ring-[#d4af37]/20';

const actionButtonClassName =
  'w-full rounded-full py-3 text-[11px] tracking-[0.24em] uppercase';

const SignInPage = () => {
  return (
    <div className="rounded-[2rem] border border-[#d4af37]/35 bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8b6b1f]">
        Agent Access
      </p>

      <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-zinc-900 sm:text-4xl">
        Log In
      </h1>

      <p className="mt-3 text-sm leading-7 text-zinc-600">
        Access your Kingsman Shop account to review orders, saved items, and
        pickup details with a refined and secure sign-in experience.
      </p>

      <form className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="signin-email"
            className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-700"
          >
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            placeholder="student@email.com"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="signin-password"
            className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-700"
          >
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            className={inputClasses}
          />
          <p className="mt-2 text-xs leading-5 text-zinc-500">
            Use at least 8 characters with a combination of letters, numbers,
            and symbols.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex items-center gap-2 text-zinc-600">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-zinc-300 accent-[#8b6b1f]"
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            className="font-semibold text-[#8b6b1f] transition hover:text-[#6f5418]"
          >
            Forgot Password?
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          className={`${actionButtonClassName} border-[#8b6b1f] bg-[#111111] text-white hover:bg-[#8b6b1f]`}
        >
          Log In
        </Button>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <Button
            type="button"
            variant="secondary"
            className={`${actionButtonClassName} border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white`}
          >
            Google
          </Button>

          <Button
            type="button"
            variant="secondary"
            className={`${actionButtonClassName} border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white`}
          >
            Apple
          </Button>
        </div>
      </form>

      <div className="mt-8 border-t border-[#d4af37]/25 pt-6 text-sm text-zinc-600">
        No account yet?{' '}
        <Link
          to="/auth/signup"
          className="font-semibold text-[#8b6b1f] transition hover:text-[#6f5418]"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default SignInPage;