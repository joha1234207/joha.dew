const menuq = document.getElementById('menu');
const ul = document.getElementById("uls");
function menu(shart) {
	if (shart === 'open') {
		menuq.style.transform = "translate(0, 0)";
		ul.style.opacity = "1";
	} else if (shart === 'close') {
		menuq.style.transform = "translate(100vw, -100vh)";
		ul.style.opacity = "0";
	}
}


