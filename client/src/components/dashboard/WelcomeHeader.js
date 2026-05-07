export default function WelcomeHeader() {
  return (
    <div className="header">

      <div>
        <h1>Welcome back, Aditya! 👋</h1>
        <p>Here's what's happening with your gold locker today.</p>
      </div>

      <div className="actions">
        <button className="btn blue">+ Deposit Gold</button>
        <button className="btn purple">Withdraw Gold</button>
        <button className="btn outline">Download Statement</button>
      </div>

    </div>
  );
}