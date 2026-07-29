import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function Login(){

	const navigate = useNavigate();

	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");


	useEffect(() => {
		const storedUser = localStorage.getItem("userName");
		const storedId = localStorage.getItem("ID");
		if (storedUser && storedUser.trim() !== "" && storedId && storedId !== "0") {
			navigate("/home");
		}
	}, [navigate]);


	async function authUser(e) {

		e.preventDefault();

		setUsername(username);

		console.log("username at auth:",username);
		
		const resp = await fetch(
			"http://localhost:3000/login",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					username,
					password
				})

			}

		);

		const res = await resp.json();

		if(res.success){	
			localStorage.setItem("userName", username);
			
			if(res.user){
				console.log("ID at login:",res.user.id);	
				localStorage.setItem("ID",res.user.id);	
			}else{
				
				console.log("createUser:",res.createUser.id);
				localStorage.setItem("ID",res.createUser.id);	
			}

		else{


			navigate("/home");

		}
		

	
	}

async function addUser(e) {

		e.preventDefault();
		
		const resp = await fetch(
			"http://localhost:3000/signup",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					username,
					password
				})

			}

		);

		const res = await resp.json();	
		
		localStorage.setItem("userName", username);

	//	const findUser = await getUser(username);
	//	console.log("find's id:",findUser.id);	
		navigate("/home");
		


		
		
	}



	async function getUser(name){

		console.log("username at getuser:",name);
		if(name != ""){
			const resp = await fetch(`http://localhost:3000/User/${name}`);

			const res = await resp.json();
				
			return res;
		}
	}

<<<<<<< HEAD

/*	if(localStorage.getItem("userName") != ""){
	
		getUser(username);
		console.log("Getting ",username);
		
	}*/


=======
>>>>>>> 64027ddb36c5ccbb6cf96e08eb04dec6850d582d
	return (

		<div className="auth-page">
			<div className="auth-layout">
				<header className="auth-nav">
					<div className="auth-nav-brand">
						<img src="/moosestaxx-logo.svg" alt="MooseStaxx logo" width={42} height={42} />
						<div>
							<strong>MooseStaxx</strong>
							<span>Personal Finance Tracker</span>
						</div>
					</div>
				</header>

<<<<<<< HEAD
		
			<form onSubmit={authUser} autoComplete="off">
			<input 
				value={username}
				autoComplete="username"
				onChange={(e) => setUsername(e.target.value)}
				
			/>
=======
				<section className="auth-card">
					<p className="eyebrow">Welcome back</p>
					<h1>Log In</h1>
					<p className="auth-copy">Use your demo account to continue into the dashboard.</p>

					<form className="auth-form" onSubmit={authUser}>
>>>>>>> 64027ddb36c5ccbb6cf96e08eb04dec6850d582d

					<input 
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						placeholder="Username"
					/>

<<<<<<< HEAD
			<button type="submit">Login</button>
			</form>
		
=======
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="Password"
					/>

					<button type="submit">Login</button>

					</form>
				</section>
			</div>
>>>>>>> 64027ddb36c5ccbb6cf96e08eb04dec6850d582d



		</div>

	);

}

export default Login;
