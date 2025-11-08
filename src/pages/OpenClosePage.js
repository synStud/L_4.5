import React, { useState } from "react";

const OpenClosePage = () => {
	
	const [url, setUrl] = useState("");
    // Переменная состояния для получения url.
	
	const handleOpenPage = () => {
		
		if (url) {
			window.open(url, "_blank");
		} else {
			alert("Введите URL!");
		}
	};
	
	const handleClosePage = () => {
		window.close();
	};
	
	return (
		<div style={{ textAlign: "center" }}>
			<h1>Открыть/Закрыть страницу</h1>
			<input type="text" placeholder="Введите URL" value={url} onChange={(e) => setUrl(e.target.value)} style={{ marginRight: "10px", padding: "5px" }} />
			<button onClick={handleOpenPage}>Открыть страницу</button>
			<br />
			<button onClick={handleClosePage} style={{ marginTop: "20px" }}>Закрыть страницу</button>
		</div>
	);
};

export default OpenClosePage;