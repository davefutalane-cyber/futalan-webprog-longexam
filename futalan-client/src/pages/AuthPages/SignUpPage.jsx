import { Link } from 'react-router-dom';
import Button from '../../components/Button';

const inputClasses =
  'mt-2 w-full rounded-2xl border border-[#8b6b1f]/30 bg-[#f8f4ea] px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-[#d4af37] focus:bg-white focus:ring-2 focus:ring-[#d4af37]/20';

const actionButtonClassName =
  'w-full rounded-full py-3 text-[11px] tracking-[0.24em] uppercase';

const SignUpPage = () => {
  return (
    <div className="rounded-[2rem] border border-[#d4af37]/35 bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8b6b1f]">
        Join the House
      </p>

      <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-zinc-900 sm:text-4xl">
        Sign Up
      </h1>

      <p className="mt-3 text-sm leading-7 text-zinc-600">
        Create your Kingsman Shop account for faster checkout, order updates,
        and a more polished shopping experience.
      </p>

      <form className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="first-name"
              className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-700"
            >
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              placeholder="First name"
              autoComplete="given-name"
              className={inputClasses}
            />
          </div>

          <div>
            <label
              htmlFor="last-name"
              className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-700"
            >
              Last Name
            </label>
            <input
              id="last-name"
              type="text"
              placeholder="Last name"
              autoComplete="family-name"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-email"
            className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-700"
          >
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            placeholder="student@email.com"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="signup-password"
            className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-700"
          >
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            placeholder="Password"
            autoComplete="new-password"
            className={inputClasses}
          />
          <p className="mt-2 text-xs leading-5 text-zinc-500">
            Use a secure password with letters, numbers, and symbols.
          </p>
        </div>

        <Button
          type="submit"
          variant="primary"
          className={`${actionButtonClassName} border-[#8b6b1f] bg-[#111111] text-white hover:bg-[#8b6b1f]`}
        >
          Create Account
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
        Already have an account?{' '}
        <Link
          to="/auth/signin"
          className="font-semibold text-[#8b6b1f] transition hover:text-[#6f5418]"
        >
          Log In
        </Link>
      </div>
    </div>
  );
};

export default SignUpPage;