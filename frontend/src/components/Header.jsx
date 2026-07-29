
import { useNavigate, Link } from "react-router-dom";

function Header(){
	const navigate = useNavigate();
	
	function signOut(){
		localStorage.setItem("userName", "");
		localStorage.setItem("ID", 0);

		console.log("Username: ",localStorage.getItem("userName"));
		console.log("ID: ",localStorage.getItem("ID"));
		localStorage.removeItem("userName");
		localStorage.removeItem("ID");
	}

	
	return (

		 <header className="head">
			<ul>
				<li className="signedIn">Signed in as: {localStorage.getItem("userName")}</li>
				<li className="logo"><img width={50} height={50} src="dummy.png" alt="Logo"/></li>
				<li className="profile"><Link onClick={signOut} to="/">Sign Out</Link></li>
			
			</ul>
			
	

		</header>

	);
	

}

export default Header;
