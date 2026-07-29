import NavBar from "../components/NavBar.jsx";

import { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import "./Invest.css";
import { useNavigate } from "react-router-dom";

function Invest() {
	const [stock, setStock] = useState(null);
	const [symbol, setSymbol] = useState("AAPL");
	const [profile, setProfile] = useState(null);
	const [popular, setPopular] = useState([]);
	const [history, setHistory] = useState({});
	const [transactions, setTransactions] = useState([]);
	const [searchSymbol, setSearchSymbol] = useState("AAPL");
	const [feed, setFeed] = useState([]);
	const [shares, setShares] = useState(1);
	const [allStocks, setAllStocks] = useState([]);

	const ID = Number(localStorage.getItem("ID"));
	const btnRef = useRef();
	const navigate = useNavigate();

	useEffect(() => {
		if (localStorage.getItem("ID") == 0 || localStorage.getItem("userName") == "") {
			navigate("/");
		}
	}, [navigate]);

	useEffect(() => {
		async function fetchTransactions() {
			const res = await fetch(`http://localhost:3000/transaction/${ID}`);
			const data = await res.json();
			setTransactions(data);
		}

		fetchTransactions();
	}, [ID]);

	useEffect(() => {
		async function fetchStocks() {
			const res = await fetch(`http://localhost:3000/share/${ID}`);
			const data = await res.json();
			setAllStocks(data);
		}

		fetchStocks();
	}, [ID]);

	useEffect(() => {
		async function loadPopular() {
			const resp = await fetch("http://localhost:3000/stocks/popular");
			const data = await resp.json();
			setPopular(data);
		}

		loadPopular();
	}, []);

	useEffect(() => {
		loadSymbolData(symbol);
	}, []);

	async function getFeed(stockSymbol) {
		let url = "";

		switch (stockSymbol.toUpperCase()) {
			case "AAPL":
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=AAPL&region=US&lang=en-US";
				break;
			case "TSLA":
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=TSLA&region=US&lang=en-US";
				break;
			case "MSFT":
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=MSFT&region=US&lang=en-US";
				break;
			case "AMZN":
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=AMZN&region=US&lang=en-US";
				break;
			case "NVDA":
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=NVDA&region=US&lang=en-US";
				break;
			case "GOOGL":
				url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=GOOGL&region=US&lang=en-US";
				break;
			default:
				url = "";
				break;
		}

		if (url !== "") {
			const resp = await fetch(`http://localhost:3000/rss?url=${url}`);
			const data = await resp.json();
			setFeed(data);
		} else {
			setFeed([]);
		}
	}

	async function loadSymbolData(nextSymbol) {
		const normalized = (nextSymbol || "").trim().toUpperCase();
		if (!normalized) {
			return;
		}

		setSymbol(normalized);

		const [quoteResp, profileResp, historyResp] = await Promise.all([
			fetch(`http://localhost:3000/stock/${normalized}`),
			fetch(`http://localhost:3000/stock/profile/${normalized}`),
			fetch(`http://localhost:3000/stock/history/${normalized}`)
		]);

		const quoteData = await quoteResp.json();
		const profileData = await profileResp.json();
		const historyData = await historyResp.json();

		setStock(quoteData);
		setProfile(profileData);
		setHistory(historyData);
		getFeed(normalized);
	}

	async function searchStock() {
		loadSymbolData(searchSymbol);
	}

	async function addStock(e) {
		e.preventDefault();

		if (!stock) {
			return;
		}

		await fetch("http://localhost:3000/share", {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				price: stock.c,
				shares: shares,
				symbol: symbol.toUpperCase()
			})
		});

		const res2 = await fetch(`http://localhost:3000/share/${ID}`);
		const data = await res2.json();
		setAllStocks(data);
	}

	async function deleteStock(sID) {
		const removed = allStocks.filter((val) => val.id !== sID);
		setAllStocks(removed);

		await fetch(`http://localhost:3000/share/${sID}`, {
			method: "DELETE",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				id: sID,
				userId: Number(localStorage.getItem("ID"))
			})
		});
	}

	const chartData = history && history["Time Series (Daily)"]
		? Object.entries(history["Time Series (Daily)"]).map(([date, values]) => ({
			date: date,
			price: Number(values["4. close"])
		})).reverse()
		: [];

	const revSum = transactions
		.filter((t) => t.type == "income" || t.type == "")
		.reduce((sum, t) => sum + Number(t.amount || 0), 0);

	const expSum = transactions
		.filter((t) => t.type != "income" && t.type != "")
		.reduce((sum, t) => sum + Number(t.amount || 0), 0);

	const networth = allStocks.reduce((sum, s) => sum + (Number(s.price || 0) * Number(s.shares || 0)), 0);

	return (
		<div className="main invest-page">
			<NavBar />

			<section className="stats invest-card">
				<h2>Dashboard</h2>
				<table className="dashboard-table">
					<thead>
						<tr>
							<td>Total Stocks</td>
							<td>Invested</td>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td className="metric-value">{allStocks.length}</td>
							<td className={(revSum - expSum) > 0 ? "metric-value value-positive" : "metric-value value-negative"}>${networth}</td>
						</tr>
					</tbody>
				</table>
			</section>

			<section className="invest-card">
				<h2>My Stocks</h2>
				<div className="yourStocks">
					<table>
						<thead>
							<tr>
								<td>Symbol</td>
								<td>Price</td>
								<td>Shares</td>
								<td>Action</td>
							</tr>
						</thead>
						<tbody>
							{allStocks.map((allStock) => (
								<tr key={allStock.id}>
									<td>{allStock.symbol}</td>
									<td>${allStock.price}</td>
									<td>{allStock.shares}</td>
									<td><button onClick={() => deleteStock(allStock.id)}>Remove</button></td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section className="gridView invest-card">
				<h2>Search Stocks</h2>
				<div className="search">
					<input value={searchSymbol} onChange={(e) => setSearchSymbol(e.target.value)} placeholder="Find stock" />
					<button ref={btnRef} onClick={() => { searchStock(); }}>Search</button>
				</div>

				{stock && (
					<div className="stock-details stock-summary">
						<div className="stock-summary-head">
							{profile?.logo && <img className="summary-logo" src={profile.logo} alt={profile?.name || symbol} />}
							<div>
								<h3>{profile?.name || symbol.toUpperCase()}</h3>
								<p>{profile?.exchange || "Market data"}</p>
							</div>
						</div>

						<table>
							<thead>
								<tr>
									<td><h3>{symbol.toUpperCase()}</h3></td>
								</tr>
							</thead>
							<tbody>
								<tr><td>Price: ${stock.c}</td></tr>
								<tr><td className={stock.d > 0 ? "value-positive" : "value-negative"}>Changes Today: {stock.d}%</td></tr>
								<tr><td className={stock.dp > 0 ? "value-positive" : "value-negative"}>Percent Change: {stock.dp}%</td></tr>
								<tr><td>High: ${stock.h}</td></tr>
								<tr><td>Low: ${stock.l}</td></tr>
								<tr><td>Open: ${stock.o}</td></tr>
								<tr><td>Previous Close: ${stock.pc}</td></tr>
							</tbody>
						</table>

						<form className="add-stock-form" onSubmit={addStock}>
							<input type="number" value={shares} placeholder="# of Shares" onChange={(e) => setShares(e.target.value)} />
							<button type="submit">Add Stock</button>
						</form>
					</div>
				)}

				<div className="chart">
					<LineChart width={1000} height={300} data={chartData}>
						<XAxis dataKey="date" />
						<YAxis />
						<Tooltip content={({ active, payload, label }) => {
							if (!active || !payload || !payload.length) {
								return null;
							}

							return (
								<div
									style={{
										backgroundColor: "#ffffff",
										color: "#0f172a",
										padding: "10px",
										border: "1px solid #cbd5e1",
										borderRadius: "10px"
									}}
								>
									<div>{label}</div>
									<div>Price: ${payload[0].value}</div>
								</div>
							);
						}} />
						<Line type="monotone" dataKey="price" name="Price" />
					</LineChart>
				</div>

				<div className="popular-section">
					<h2>Popular</h2>
					<div className="pop">
						{popular.map((stockItem) => (
							<div key={stockItem.symbol}>
								<h3>{stockItem.symbol}</h3>
								<ul className="popular">
									<li>Price: ${stockItem.price}</li>
									<li className={stockItem.change > 0 ? "value-positive" : "value-negative"}>Change: {stockItem.change}</li>
									<li className={stockItem.percentChange > 0 ? "value-positive" : "value-negative"}>{stockItem.percentChange}%</li>
								</ul>
							</div>
						))}
					</div>
				</div>

				<h2>News: {symbol}</h2>
				<div className="feed">
					{feed.map((article) => (
						<div className="feed-item" key={article.guid || article.link}>
							<h3>{article.title}</h3>
							<p>{article.contentSnippet}</p>
							<a href={article.link} target="_blank" rel="noreferrer">Read More</a>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}

export default Invest;
