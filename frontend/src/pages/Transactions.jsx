import NavBar from "../components/NavBar.jsx";
import Table from "../components/Table.jsx";

import "./Transactions.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Transactions() {
	const [cat, setCat] = useState("");
	const [type, setType] = useState("");
	const [amount, setAmount] = useState("");
	const [desc, setDesc] = useState("");
	const [active, setActive] = useState(false);
	const [text, setText] = useState("+ Add");
	const [transactions, setTransactions] = useState([]);
	const [sortBy, setSortBy] = useState("amount");
	const [orderBy, setOrderBy] = useState("ascending");
	const [query, setQuery] = useState("");
	const [restore, setRestore] = useState([]);

	const headers = ["ID", "Date", "Category", "Type", "Notes", "Amount"];
	const ID = Number(localStorage.getItem("ID"));
	let copyTransactions = [...transactions];

	const navigate = useNavigate();

	useEffect(() => {
		if (localStorage.getItem("ID") == 0 || localStorage.getItem("userName") == "") {
			navigate("/");
		}
	}, [navigate]);

	useEffect(() => {
		async function fetchData() {
			const res = await fetch(`http://localhost:3000/transaction/${ID}`);
			const data = await res.json();

			setTransactions(data);
			setRestore(data);
		}

		fetchData();
	}, [ID]);

	async function reset() {
		const res = await fetch(`http://localhost:3000/transaction/${ID}`);
		const data = await res.json();

		setTransactions(data);
		setRestore(data);
		setQuery("");
	}

	async function applyFilters(e) {
		e.preventDefault();

		const source = restore.length > 0 ? [...restore] : [...transactions];
		const normalizedQuery = query.trim().toLowerCase();

		let filtered = source;
		if (normalizedQuery !== "") {
			filtered = source.filter((transaction) => (
				(transaction.category || "").toLowerCase().includes(normalizedQuery) ||
				(transaction.type || "").toLowerCase().includes(normalizedQuery) ||
				String(transaction.amount || "").toLowerCase().includes(normalizedQuery) ||
				(transaction.description || "").toLowerCase().includes(normalizedQuery) ||
				String(transaction.id || "").toLowerCase().includes(normalizedQuery) ||
				String(transaction.date || "").toLowerCase().includes(normalizedQuery)
			));
		}

		const direction = orderBy === "descending" ? -1 : 1;
		const sorted = [...filtered].sort((a, b) => {
			switch (sortBy) {
				case "amount":
					return direction * (Number(a.amount) - Number(b.amount));
				case "id":
					return direction * (Number(a.id) - Number(b.id));
				case "category":
					return direction * (a.category || "").localeCompare(b.category || "");
				case "type":
					return direction * (a.type || "").localeCompare(b.type || "");
				case "date":
					return direction * (new Date(a.date).getTime() - new Date(b.date).getTime());
				default:
					return 0;
			}
		});

		setTransactions(sorted);
	}

	async function addTransaction(e) {
		e.preventDefault();

		const resp = await fetch("http://localhost:3000/transaction", {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				amount: Number(amount),
				category: cat,
				type: type,
				description: desc
			})
		});

		const res = await resp.json();

		setTransactions((prev) => [...prev, res]);
		setRestore((prev) => [...prev, res]);
	}

	return (
		<div className="transactions-shell">
			<NavBar />
			<div id="transactionsButtons">
				<div>
					<button
						id="new"
						onClick={() => {
							setActive(!active);
							active ? setText("+ Add") : setText("Cancel");
						}}
					>
						{text}
					</button>

					<form className="add-form" onSubmit={addTransaction}>
						<ul id="addTransaction" style={{ display: active ? "block" : "none" }}>
							<li>
								<label htmlFor="transaction-amount">Amount</label>
								<input
									id="transaction-amount"
									type="number"
									name="amount"
									placeholder="Enter amount"
									onChange={(e) => setAmount(e.target.value)}
								/>
							</li>

							<li className="field-category">
								<label htmlFor="transaction-category">Category</label>
								<select
									id="transaction-category"
									value={cat}
									onChange={(e) => setCat(e.target.value)}
								>
									<option value="housing">Housing</option>
									<option value="food">Food</option>
									<option value="transportation">Transportation</option>
									<option value="health">Health</option>
									<option value="shopping">Shopping</option>
									<option value="entertainment">Entertainment</option>
									<option value="education">Education</option>
									<option value="finance">Finance</option>
									<option value="personal">Personal</option>
									<option value="travel">Travel</option>
									<option value="misc">Misc</option>
								</select>
							</li>

							<li className="field-type">
								<label htmlFor="transaction-type">Type</label>
								<select id="transaction-type" value={type} onChange={(e) => setType(e.target.value)}>
									<option value="income">Income</option>
									<option value="expense">Expense</option>
								</select>
							</li>

							<li className="field-description">
								<label htmlFor="transaction-description">Description</label>
								<textarea
									id="transaction-description"
									value={desc}
									onChange={(e) => setDesc(e.target.value)}
									placeholder="Enter Description"
								/>
							</li>

							<li className="field-submit">
								<button className="add-transaction-submit" type="submit">Add Transaction</button>
							</li>
						</ul>
					</form>

					<form className="query-sort-form" onSubmit={applyFilters}>
						<div className="filter-field filter-field-search">
							<label htmlFor="search">Search</label>
							<input
								id="search"
								type="text"
								placeholder="Search"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
							/>
						</div>

						<div className="filter-field">
							<label htmlFor="sort">Sort By</label>
							<select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
								<option value="amount">Amount</option>
								<option value="id">ID</option>
								<option value="category">Category</option>
								<option value="type">Type</option>
								<option value="date">Date</option>
							</select>
						</div>

						<div className="filter-field">
							<label htmlFor="order">Order</label>
							<select id="order" value={orderBy} onChange={(e) => setOrderBy(e.target.value)}>
								<option value="ascending">Ascending</option>
								<option value="descending">Descending</option>
							</select>
						</div>

						<div className="filter-actions">
							<button type="submit">Apply</button>
							<button type="button" onClick={() => reset()}>Reset</button>
						</div>
					</form>
				</div>

				<Table
					headers={headers}
					transactions={copyTransactions}
					setTransactions={setTransactions}
					restore={restore}
					setRestore={setRestore}
					id="transactionsTable"
				/>
			</div>
		</div>
	);
}

export default Transactions;
