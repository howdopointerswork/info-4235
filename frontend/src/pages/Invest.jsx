import NavBar from "../components/NavBar.jsx";
import Header from "../components/Header.jsx";

import { useState, useEffect, useRef } from "react";
import {LineChart, Line, XAxis, YAxis, Tooltip} from "recharts";
import "./Invest.css";
import { rowCount } from "../components/Table.jsx";
import { useNavigate } from "react-router-dom";

function Invest(){

	const [stock, setStock] = useState(null);
	const [symbol, setSymbol] = useState("AAPL");
	const [profile, setProfile] = useState(null);
	const [popular, setPopular] = useState([]);
	const [history, setHistory] = useState({});
	const [count, setCount] = useState(0);
	const [transactions, setTransactions] = useState([]);
	const [gains, setGains] = useState(true);
	const [revTotal, setRevTotal] = useState(0);
	const [expTotal, setExpTotal] = useState(0);
	const [searchSymbol, setSearchSymbol] = useState("AAPL");
	const [feed, setFeed] = useState([]);
	const [shares, setShares] = useState(1);
	const [allStocks, setAllStocks] = useState([]);


	let rev = [];
	let exp = [];
	
	let revSum = 0;
	let expSum = 0;
	let networth = 0;
	

	const ID = localStorage.getItem("ID");
	const btnRef = useRef();
	

	const navigate = useNavigate();

	useEffect(() => {
		console.log("ID is:",localStorage.getItem("ID"));
		console.log("Username is:",localStorage.getItem("userName"));	
		if(localStorage.getItem("ID") == 0 || localStorage.getItem("userName") == ""){
			console.log("outta here!");
			navigate("/");
		}
	}, []);


useEffect(() => {
	async function fetchData(){
		const res = await fetch(`http://localhost:3000/transaction/${ID}`);
		const data = await res.json();

		setTransactions(data);

	}

	fetchData();

}, []);

useEffect(() => {
	async function getHistory(){

		const resp = await fetch(`http://localhost:3000/stock/history/${symbol}`);

		const data = await resp.json();
		console.log("History data: ");
		console.log(data);
		
		setHistory(data);

	}


	getHistory();
		}, []);





	async function addStock(e){
		
		e.preventDefault();
			
		console.log("adding...");

		console.log("Symbol:",symbol);
		console.log("Search Symbol:", searchSymbol);

		setSymbol(searchSymbol);

		console.log("Symbol After:",symbol);

		const resp = await fetch(
			"http://localhost:3000/share",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					price: stock.c,
					shares: shares,
					symbol: symbol.toUpperCase()

					
					

				}),

			});
	

		const res = await resp.json();

		const res2 = await fetch(`http://localhost:3000/share/${ID}`);
		const data = await res2.json();

		setAllStocks(data);	
					
		

	}


useEffect(() => {
	async function fetchStocks() {	
			
		const res = await fetch(`http://localhost:3000/share/${ID}`);
		const data = await res.json();

		setAllStocks(data);
	


	
		}

	fetchStocks();
	getFeed();
	searchStock();


}, []);




	async function getFeed(){

		let url = "";

		switch(symbol.toUpperCase()){

			case "AAPL":
				console.log("Fetch apple");
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=AAPL&region=US&lang=en-US";
				break;
			case "TSLA":
				console.log("Fetch tesla");
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=TSLA&region=US&lang=en-US";
				break;
			case "MSFT":
				console.log("Fetch microsoft");
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=MSFT&region=US&lang=en-US";
				break;
			case "AMZN":
				console.log("Fetch amazon");
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=AMZN&region=US&lang=en-US";
				break;
			case "NVDA":
				console.log("Fetch nvidia");
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=NVDA&region=US&lang=en-US";
				break;
			case "GOOGL":
				console.log("Fetch google");
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=GOOGL&region=US&lang=en-US";
				break;
			default:
				console.log("No match");
				url = "";
				break;


		}

			if(url != ""){

				const resp = await fetch(`http://localhost:3000/rss?url=${url}`);

				const data = await resp.json();

				setFeed(data);

				console.log(data);


			}
		
	}





	useEffect(() => {
		async function loadPopular(){

			const resp = await fetch("http://localhost:3000/stocks/popular");

			const data = await resp.json();

			setPopular(data);
		}

		loadPopular();

	}, []);



	async function searchStock(){
		
		
		console.log("search symbol:",searchSymbol);
	
		console.log("symbol:",symbol);

		setSymbol(searchSymbol);
	
		if(symbol != ""){
		const resp = await fetch(`http://localhost:3000/stock/${searchSymbol}`);

		const data = await resp.json();

	//	console.log(data);

		setStock(data);

		const profileResp = await fetch(`http://localhost:3000/stock/profile/${searchSymbol}`);

		const profileData = await profileResp.json();

		setProfile(profileData);
		}else{
			console.log("Empty");
		
		}
	}

	async function deleteStock(sID){
	
		console.log("Deleting " + sID);
		
		const removed = allStocks.filter(val => val.id !== sID);
		setAllStocks(removed);
		
		const resp = await fetch(`http://localhost:3000/share/${sID}`,
			{
				method: "DELETE",

				headers: {
					"Content-Type": "application/json"
				},

				body: JSON.stringify({
					id: sID,
					userId: Number(localStorage.getItem("ID"))
				})
			}

		);
	}

	
	

	

	const chartData = history && history["Time Series (Daily)"] ? Object.entries(history["Time Series (Daily)"]).map(([date, values]) => ({
		date: date,
		price: Number(values["4. close"])
	})).reverse() : [];


	rowCount().then(newCount => {
		setCount(newCount);	
	});


	
	console.log("Chart data:",chartData);

	if(transactions.length == count && gains && count > 0){
		
		for(const transaction of transactions){

			if(transaction.type == "income" || transaction.type == ""){
				rev.push(transaction);	
			}else{
				exp.push(transaction);
			}
		}

		for(const revenue of rev){

			revSum = revSum + revenue.amount;	
		}

		for(const expense of exp){

			expSum = expSum + expense.amount;
		}
		console.log("Rev:",revSum);
		console.log("Exp:",expSum);
		setRevTotal(revSum);
		setExpTotal(expSum);

		setGains(false);

	}


	for(const allStock of allStocks){

		networth += (allStock.price * allStock.shares);
	}


	return(
		<div className="main">

			<Header />

			<NavBar />
		
			<h2>Dashboard</h2>
			<div className="stats" style={{ margin: "5em" }}>
				<table style= {{ margin: "0 auto" }}>
					<thead>
						<tr> 
							<td style={{ padding: "2em" }}><h2>Total Stocks</h2></td>
							<td style={{ padding: "2em" }}><h2>Invested</h2></td>
												</tr>
					</thead>
					<tbody>
						<tr>
							<td style={{ fontSize: "2em" }}>{allStocks.length}</td>
							<td style={{ color: revTotal-expTotal > 0 ? "green" : "red", fontSize: "2em" }}>${networth}</td>
												</tr>
					</tbody>
				</table>
			</div>

			<h2 style={{ borderBottom: "2px solid white" }}>My Stocks</h2>
			<div className="yourStocks" style={{marginTop: "4em", overflowY: "auto", maxHeight: "400px", backgroundColor: "#111111"}}>
			
		

			<table style={{ margin: "0 auto", fontSize: "2em" }}>

			<thead> 

							<tr>
					<td>Symbol</td>
					<td>Price</td>
					<td>Shares</td>
				</tr>
			</thead>
				
			<tbody>
			
				{allStocks.map((allStock) => {

				return(
				<tr key={allStock.id}>
						
				<td style={{ padding: "0.5em" }}>{allStock.symbol}</td>
				<td style={{ padding: "0.5em" }}>${allStock.price}</td>
				<td style={{ padding: "0.5em" }}>{allStock.shares}</td>
				<td style={{ padding: "0.5em" }}><button style={{ fontSize: "1em" }} onClick={() => deleteStock(allStock.id)}>Remove</button></td>

				</tr>
				);

				})}
			</tbody>
			</table>

		
			</div>


		
			<div className="gridView">
			<h2 style={{ marginTop: "2em",  borderBottom: "2px solid white" }}>Search Stocks</h2>
			<div className="search" style={{ marginTop: "4em" }}>

			<input value={searchSymbol} onChange={(e) => setSearchSymbol(e.target.value)} placeholder="Find Stock" style={{ fontSize: "2em", textAlign: "center" }} />
		

			<button ref={btnRef} onClick={() => {searchStock() }} style={{ fontSize: "2em" }}>Search</button>
			
			{profile && (

				<div className="profile">
					<img src={profile.logo} alt={profile.name} width="80" />
					<h2>{profile.name}</h2>
					<p>{profile.exchange}</p>
					

				</div>

			)}

		


			{stock && (
				<div>
					<table style={{ margin: "0 auto", textAlign: "center"}}>
						<thead>
						<tr>
							<td><h2>{symbol.toUpperCase()}</h2></td>
						</tr>
						</thead>
						<tbody>
						<tr>	
							<td>Price: ${stock.c}</td>
						</tr>
						<tr>
							<td style={{ color: stock.d > 0 ? "green" : "red"}}>Changes Today: {stock.d}%</td>
						</tr>
						<tr>
							<td style={{ color: stock.dp > 0 ? "green" : "red" }}>Percent Change: {stock.dp}%</td>
						</tr>
						<tr>
							<td>High: ${stock.h}</td>
						</tr>
						<tr>
							<td>Low: ${stock.l}</td>
						</tr>
						<tr>
							<td>Open: ${stock.o}</td>
						</tr>
						<tr>
							<td>Previous Close: ${stock.pc}</td>
						</tr>

						
							
					
						</tbody>
					</table>

					<form onSubmit={addStock}> 
							<input type="number" value={shares} placeholder="# of Shares" onChange={(e) => setShares(e.target.value)} style={{ fontSize: "2em" }}/>

							<button type="submit" style={{fontSize: "2em", backgroundColor: "green"}}>Add Stock</button>
							</form>
		
				</div>
			)}
				</div>

				<div className="chart">
					
					<LineChart width={1000} height={300} data={chartData} onMouseMove={(e) => {
        console.log("index", e.activeTooltipIndex);
        console.log("payload", e.activePayload);
        console.log("chartData item", chartData[e.activeTooltipIndex]);
    }}>
					<XAxis dataKey="date"/>
					<YAxis />

		<Tooltip     content={({ active, payload, label }) => {
        if (!active || !payload || !payload.length) {
            return null;
        }

        return (
            <div
                style={{
                    backgroundColor: "",
                    color: "black",
                    padding: "10px",
                    border: "1px solid #ccc"
                }}
            >
                <div>{label}</div>
                <div>
                    Price: ${payload[0].value}
                </div>
            </div>
        );
    }}/>
					<Line type="monotone" dataKey="price" name="Price" />
					</LineChart>

				</div>
				
		

			<h2 style={{ marginTop: "2em", borderBottom: "2px solid white" }}>Popular</h2>
			<div className="pop">
			
				{popular.map(stock => (

					<div key={stock.symbol}>

						<h3>{stock.symbol}</h3>
						<ul className="popular">
						<li>Price: ${stock.price}</li>
						<li style={{ color: stock.change > 0 ? "green" : "red" }}>Change: {stock.change}</li>
						<li style={{ color: stock.percentChange > 0 ? "green" : "red" }}>{stock.percentChange}%</li>
						</ul>
					</div>
				))}

			</div>

			<h2 style={{ marginTop: "2em", borderBottom: "solid 2px white" }}>News: {symbol}</h2>
			<div className="feed">
			{feed.map((article) => (
					<div style={{ margin: "4em", border: "2px solid white", padding: "1em"}} key={article.guid || article.link}>
						<h2 style={{ fontStyle: "italic" }}>{article.title}</h2>
						<p>{article.contentSnippet}</p>
						<a href={article.link} target="_blank" rel="noreferrer">Read More</a>
				
					</div>
				))}

			</div>

		</div>


		</div>


			);

}

export default Invest;
