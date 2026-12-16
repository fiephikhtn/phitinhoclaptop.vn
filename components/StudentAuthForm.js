export default function StudentAuthForm({ mode }) {
  const isRegister = mode === 'register';
  const heading = isRegister ? 'Student Registration' : 'Student Login';

  return (
    <>
      <section className="hero">
        <h1>{heading}</h1>
        <p>Student accounts will be available after the authentication API is connected. This preview does not collect or store information.</p>
      </section>
      <form className="auth-form">
        {isRegister && (
          <label>
            Student name
            <input name="name" type="text" autoComplete="off" disabled />
          </label>
        )}
        <label>
          Email address
          <input name="email" type="email" autoComplete="off" disabled />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="off" disabled />
        </label>
        <button className="auth-button" type="button" disabled>
          {isRegister ? 'Create account' : 'Log in'} (Coming soon)
        </button>
        <p className="auth-notice" role="note">Do not enter real account details until the API is ready.</p>
      </form>
    </>
  );
}
