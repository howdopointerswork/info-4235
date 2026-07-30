import NavBar from "../components/NavBar.jsx";

import "./Budget.css";

import { useState, useEffect } from "react";

import {LineChart, PieChart, Pie, Legend, Cell, Line, XAxis, YAxis, Tooltip} from "recharts";
import { useNavigate } from "react-router-dom";



function Budget() {
	const [transactions, setTransactions] = useState([]);
	const [target, setTarget] = useState(0);
	const [month, setMonth] = useState("");
	const [year, setYear] = useState(0);

	const ID = localStorage.getItem("ID");

	let revSum = 0;
	let expSum = 0;
	let diff = 0;
	const values = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
	const categories = [
		"Housing",
		"Food",
		"Transportation",
		"Health",
		"Shopping",
		"Entertainment",
		"Education",
		"Finance",
		"Personal",
		"Travel",
		"Misc"
	];

	const colors = [
		"#3B82F6", // Housing
		"#10B981", // Food
		"#F59E0B", // Transportation
		"#EF4444", // Health
		"#8B5CF6", // Shopping
		"#F97316", // Entertainment
		"#06B6D4", // Education
		"#14B8A6", // Finance
		"#84CC16", // Personal
		"#EC4899", // Travel
		"#64748B"  // Misc
	];

	const navigate = useNavigate();

	useEffect(() => {
		if (localStorage.getItem("ID") == 0 || localStorage.getItem("userName") == "") {
			navigate("/");
		}
	}, [navigate]);

	useEffect(() => {
		async function getTransactions() {
			const res = await fetch(`http://localhost:3000/transaction/${ID}`);
			const data = await res.json();
			setTransactions(data);
		}

		getTransactions();
	}, [ID]);

	useEffect(() => {
		async function getTarget() {
			const resp = await fetch(`http://localhost:3000/target/${ID}`);
			const data = await resp.json();
			setTarget(data.target);
		}

		getTarget();
	}, [ID]);



	function resetFilter(){

		setMonth("");
		
	}

	async function changeTarget() {
		await fetch(`http://localhost:3000/target/${ID}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				target: target
			})
		});
	}





	if (transactions.length > 0) {

		let convert = 0;

		switch(month.toLowerCase()){

			case "":
				convert = 0;
				break;
			case "jan":
				convert = 1;
				break;
			case "feb":
				convert = 2;
				break;
			case "mar":
				convert = 3;
				break;
			case "apr":
				convert = 4;
				break;
			case "may":
				convert = 5;
				break;
			case "jun":
				convert = 6;
				break;
			case "jul":
				convert = 7;
				break;
			case "aug":
				convert = 8;
				break;
			case "sep":
				convert = 9;
				break;
			case "oct":
				convert = 10;
				break;
			case "nov":
				convert = 11;
				break;
			case "dec":
				convert = 12;
				break;
		
		}

	if (transactions.length > 0) {
		for (const transaction of transactions) {
			const mon = Number(transaction.date.toString().slice(5,7));
			const yr = Number(transaction.date.toString().slice(0,4)); 
			const now = new Date();
			const nowYr = Number(now.toString().slice(11,16));


			if (transaction.type == "income" || transaction.type == "") {
				revSum += transaction.amount;
			} else {
				if((convert == 0 || mon == convert) && nowYr == yr){
				expSum += transaction.amount;
				}
			}
		}

		diff = revSum - expSum;
	}


		for (const transaction of transactions) {
			if (transaction.type == "expense") {

				const mon = Number(transaction.date.toString().slice(5,7));
				const yr = Number(transaction.date.toString().slice(0,4)); 
				const now = new Date();
				const nowYr = Number(now.toString().slice(11,16));

			
			
				if((convert == 0 || mon == convert) && yr == nowYr){
				switch (transaction.category.toLowerCase()) {
					case "housing":
						values[0] += transaction.amount;
						break;
					case "food":
						values[1] += transaction.amount;
						break;
					case "transportation":
						values[2] += transaction.amount;
						break;
					case "health":
						values[3] += transaction.amount;
						break;
					case "shopping":
						values[4] += transaction.amount;
						break;
					case "entertainment":
						values[5] += transaction.amount;
						break;
					case "education":
						values[6] += transaction.amount;
						break;
					case "finance":
						values[7] += transaction.amount;
						break;
					case "personal":
						values[8] += transaction.amount;
						break;
					case "travel":
						values[9] += transaction.amount;
						break;
					case "misc":
						values[10] += transaction.amount;
						break;
					default:
						values[10] += transaction.amount;
						break;
				}

				}
			}
		}
	}

	const data = values.map((value, i) => ({
		name: categories[i],
		value: value,
		percent: expSum > 0 ? Number((value / expSum).toFixed(2)) : 0
	}));



	function getCategoryIconPath(categoryName) {
		switch ((categoryName || "").toLowerCase()) {
			case "housing":
				return "M4 20h16v-8l-8-6-8 6v8zm5-1v-5h6v5H9z";
			case "food":
				return "M5 2h3v8a2 2 0 11-3 0V2zm4 0h3v8a2 2 0 11-3 0V2zm6 0h3v6h1v14h-5V8h1V2z";
			case "transportation":
				return "M5 16l1-5 2-4h8l2 4 1 5h-1a2 2 0 11-4 0H10a2 2 0 11-4 0H5zm3-5h8l-1-2H9l-1 2z";
			case "health":
				return "M10 4h4v4h4v4h-4v4h-4v-4H6V8h4V4z";
			case "shopping":
				return "M6 7h12l-1 11H7L6 7zm3-3h6l1 3H8l1-3z";
			case "entertainment":
				return "M4 7h16v10H4V7zm3 2v6l6-3-6-3z";
			case "education":
				return "M3 9l9-5 9 5-9 5-9-5zm3 3.5l6 3.5 6-3.5V16l-6 3-6-3v-3.5z";
			case "finance":
				return "M12 3a1 1 0 011 1v1.1a4 4 0 010 7.8V15a4 4 0 010 7.8V24h-2v-1.2a5 5 0 01-3.5-1.8l1.4-1.4c.6.6 1.4 1 2.3 1.1v-4.4c-2.3-.5-4-2.1-4-4.4 0-2.3 1.7-4 4-4.4V4a1 1 0 011-1zm-1 3.3c-1.2.3-2 1.2-2 2.4 0 1.2.8 2.1 2 2.4V6.3zm2 11.4v4.4c1.2-.3 2-1.2 2-2.4 0-1.2-.8-2.1-2-2.4z";
			case "personal":
				return "M12 3a4 4 0 110 8 4 4 0 010-8zm0 10c4 0 7 2.2 7 5v2H5v-2c0-2.8 3-5 7-5z";
			case "travel":
				return "M2 14l20-5-1.5-2.5-7.2 1.8-4.3-4.8-2.2.6 2.1 5-5.4 1.3-2.4-1.8-1.1.4L5.5 13.5l-3.5.9V14z";
			default:
				return "M5 4h14v2H5V4zm0 5h14v2H5V9zm0 5h14v2H5v-2zm0 5h14v2H5v-2z";
		}
	}



	return (
		<div className="budget-shell">
			<NavBar />

			<section className="budget-card overview-card">
				<h2>Overview</h2>
				<table className="budget-overview-table">
					<tbody>
						<tr>
							<td>Income</td>
							<td className="value-positive">${revSum}</td>
						</tr>
						<tr>
							<td>Expenses</td>
							<td className="value-negative">${expSum}</td>
						</tr>
						<tr>
							<td>Remaining</td>
							<td className={revSum - expSum > 0 ? "value-positive" : "value-negative"}>${revSum - expSum}</td>
						</tr>
						<tr>
							<td>Savings Rate</td>
							<td>{revSum > 0 ? ((revSum - expSum) / revSum).toFixed(2) : "0.00"}%</td>
						</tr>
					</tbody>
				</table>
			</section>

			<section className="goal">
				<h2>Goal</h2>
				<p className="goal-value">{diff} / {target}</p>
				<progress value={diff} max={target || 1} />
				<form className="goal-form" onSubmit={(e) => { e.preventDefault(); changeTarget(); }}>
					<input type="number" placeholder="New target" onChange={(e) => setTarget(e.target.value)} />
					<button type="submit">Update</button>
				</form>
			</section>

			<section className="budget-card spending-card">
				<h2>Your Spending</h2>
				<label htmlFor="filterMonth">Filter by Month</label>
				<select style={{ marginLeft: "1em" }} name="filterMonth"  onChange={(e) => setMonth(e.target.value)}>
					<option>Jan</option>
					<option>Feb</option>
					<option>Mar</option>
					<option>Apr</option>
					<option>May</option>
					<option>Jun</option>
					<option>Jul</option>
					<option>Aug</option>
					<option>Sep</option>
					<option>Oct</option>
					<option>Nov</option>
					<option>Dec</option>
				
				</select>

				<button onClick={resetFilter} style={{ marginLeft: "1em" }}>Reset</button>
				<div className="spending-grid">
					<div className="pie-shell">
						<PieChart width={560} height={460}>
							<Pie data={data} dataKey="value" nameKey="name">
								{data.map((entry, index) => (
									<Cell key={`cell-${index}`} fill={colors[index]} />
								))}
							</Pie>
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
										<div>Value: ${payload[0].value}</div>
									</div>
								);
							}} />
							<Legend />
						</PieChart>
					</div>

					<div className="breakdown">
						<h3>Breakdown</h3>
						{data.map((entry) => (
							<p key={entry.name} className="breakdown-item">
								<span className="breakdown-icon" aria-hidden="true">
									<svg viewBox="0 0 24 24"><path d={getCategoryIconPath(entry.name)}/></svg>
								</span>
								<span>{entry.name}: ${entry.value} ({entry.percent * 100}%)</span>
							</p>
						))}
					</div>
				</div>
			</section>
		</div>
	);
}

export default Budget;
