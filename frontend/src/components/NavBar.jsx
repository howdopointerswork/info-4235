import { Link } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
	const displayName = (localStorage.getItem("userName") || "").trim() || "User";

	function signOut() {
		localStorage.setItem("userName", "");
		localStorage.setItem("ID", 0);
	}

	return (
		<nav className="topbar">
			<div className="topbar-brand">
				<img src="/moosestaxx-logo.svg" alt="MooseStaxx logo" width={44} height={44} />
				<div className="topbar-brand-text">
					<strong>MooseStaxx</strong>
					<span>Personal Finance Tracker</span>
				</div>
			</div>

			<div className="topbar-links">
				<Link to="/home">Home</Link>
				<Link to="/transactions">Transactions</Link>
				<Link to="/budgeting">Budgeting</Link>
				<Link to="/investing">Invest</Link>
			</div>

			<div className="topbar-account">
				<span className="signedIn">Signed in as: {displayName}</span>
				<Link className="topbar-signout" onClick={signOut} to="/">Sign Out</Link>
			</div>
		</nav>
	);
}

export default NavBar;
