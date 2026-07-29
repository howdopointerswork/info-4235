import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


function Login(){

	const navigate = useNavigate();

	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");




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

			navigate("/home");

		}else{
			console.log("Authentication failed");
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


/*	if(localStorage.getItem("userName") != ""){
	
		getUser(username);
		console.log("Getting ",username);
		
	}*/


	return (

		<div>
			<h1>Log In</h1>

		
			<form onSubmit={authUser} autoComplete="off">
			<input 
				value={username}
				autoComplete="username"
				onChange={(e) => setUsername(e.target.value)}
				
			/>

			<input
				type="password"
				value={password}
				onChange={(e) => setPassword(e.target.value)}
			/>

			<button type="submit">Login</button>
			</form>
		



		</div>

	);

}

export default Login;
