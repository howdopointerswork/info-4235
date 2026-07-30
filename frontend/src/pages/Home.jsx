import NavBar from "../components/NavBar.jsx";

import "./Home.css";

import { useState, useEffect } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
	const [news, setNews] = useState([]);
	const [current, setCurrent] = useState(0);
	const [markets, setMarkets] = useState([]);
	const [newsError, setNewsError] = useState(false);
	const navigate = useNavigate();
	const refreshKey = "home-refresh-after-news-link";

	// This placeholder keeps the page useful while the live RSS feed loads or fails.
	const fallbackNewsItem = {
		title: "Loading news...",
		desc: "We are waiting for the live feed, but the rest of the page can still render.",
		link: "https://www.cnbc.com"
	};

useEffect(() => {
	
		if(localStorage.getItem("ID") == 0 || localStorage.getItem("userName") == ""){
		
			navigate("/");
		}
	}, [navigate]);

	useEffect(() => {
		async function getMarkets() {
			try {
				const resp = await fetch("http://localhost:3000/markets");
				const data = await resp.json();
				setMarkets(data);
			} catch (err) {
				console.error(err);
			}
		}

		async function getNews() {
			try {
				const resp = await fetch("http://localhost:3000/news");
				const data = await resp.json();
				setNews(data);
				setNewsError(false);
			} catch (err) {
				console.error(err);
				setNewsError(true);
			}
		}

		getMarkets();
		getNews();
	}, []);

	useEffect(() => {
		const refreshAfterReturn = () => {
			if (sessionStorage.getItem(refreshKey) === "1") {
				sessionStorage.removeItem(refreshKey);
				window.location.reload();
			}
		};

		window.addEventListener("focus", refreshAfterReturn);
		window.addEventListener("pageshow", refreshAfterReturn);

		return () => {
			window.removeEventListener("focus", refreshAfterReturn);
			window.removeEventListener("pageshow", refreshAfterReturn);
		};
	}, []);

	// Use a placeholder card until the live feed arrives so the market section is visible right away.
	const displayedNews = news.length > 0 ? news[current] : fallbackNewsItem;





useEffect(() => {
	if(news.length == 0){
		return;
	}

	const timer = setInterval(() => {

		setCurrent(prev => (prev + 1) % news.length);
}, 5000);

	return () => clearInterval(timer);

	}, [news]);


if(news.length === 0){
	return <p>Loading news...</p>
}



//console.log("News:",news);




	return (
		<div>
			<NavBar />

			<div className="home-shell">
				<div className="newsTicker">
					<div className="overlay">
						<img width={400} height={400} src={`${current}.png`} />
						<h2>{displayedNews.title}</h2>
						<p>{news.length > 0 ? displayedNews.desc : (newsError ? "Using fallback news..." : displayedNews.desc)}</p>

						<a
							href={displayedNews.link}
							target="_blank"
							rel="noreferrer"
							onClick={() => sessionStorage.setItem(refreshKey, "1")}
						>
							Read more
						</a>
					</div>
				</div>

				<div className="markets">
					<div className="section-heading section-heading--markets">
						<h2>Market Overview</h2>
						<p>Current snapshot of major market indexes and funds.</p>
					</div>

					<table style={{ margin: "0 auto" }}>
						<thead>
							<tr>
								<td><h3>Name</h3></td>
								<td><h3>Symbol</h3></td>
								<td><h3>Price</h3></td>
								<td><h3>Change</h3></td>
							</tr>
						</thead>

						<tbody>
							{markets.map((market) => (
								<tr key={market.symbol}>
									<td>{market.name}</td>
									<td>{market.symbol}</td>
									<td>{market.price}</td>
									<td style={{ color: market.change > 0 ? "green" : "red" }}>{market.change}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<div className="links">
					<div className="section-heading section-heading--resources">
						<h2>Useful Resources</h2>
						<p>Quick links for brokerages, market research, and trusted financial news.</p>
					</div>
					<div className="resource-grid">
						<section className="resource-card resource-card--blue">
							<div className="resource-card__header">
								<h3>Investing</h3>
								<p>Brokerages to open an account and manage long-term investing.</p>
							</div>
							<div className="resource-links">
								<a href="https://www.wealthsimple.com" className="resource-tile">
									<img width={200} height={200} src="ws.png" alt="WealthSimple" />
									<span>Wealth Simple</span>
								</a>
								<a href="https://www.questrade.com" className="resource-tile">
									<img width={200} height={200} src="questrade.png" alt="Questrade" />
									<span>Questrade</span>
								</a>
								<a href="https://www.interactivebrokers.com" className="resource-tile">
									<img width={200} height={200} src="ib.jpg" alt="Interactive Brokers" />
									<span>Interactive Brokers</span>
								</a>
							</div>
						</section>

						<section className="resource-card resource-card--green">
							<div className="resource-card__header">
								<h3>Market Research</h3>
								<p>Useful analysis tools and research publications for deeper reading.</p>
							</div>
							<div className="resource-links">
								<a href="https://www.fool.com" className="resource-tile">
									<img width={200} height={200} src="fool.png" alt="Motley Fool" />
									<span>Motley Fool</span>
								</a>
								<a href="https://www.seekingalpha.com" className="resource-tile">
									<img width={200} height={200} src="alpha.png" alt="Seeking Alpha" />
									<span>Seeking Alpha</span>
								</a>
								<a href="https://www.morningstar.com" className="resource-tile">
									<img width={200} height={200} src="star.png" alt="Morningstar" />
									<span>Morning Star</span>
								</a>
							</div>
						</section>

						<section className="resource-card resource-card--amber">
							<div className="resource-card__header">
								<h3>News</h3>
								<p>News sources for live market coverage and quick headlines.</p>
							</div>
							<div className="resource-links">
								<a href="https://www.cnbc.com" className="resource-tile">
									<img width={200} height={200} src="cnbc.png" alt="CNBC" />
									<span>CNBC</span>
								</a>
								<a href="https://www.bloomberg.com" className="resource-tile">
									<img width={200} height={200} src="bloomberg.png" alt="Bloomberg" />
									<span>Bloomberg</span>
								</a>
								<a href="https://ca.finance.yahoo.com" className="resource-tile">
									<img width={200} height={200} src="yahoo.gif" alt="Yahoo Finance" />
									<span>Yahoo Finance</span>
								</a>
							</div>
						</section>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Home;
