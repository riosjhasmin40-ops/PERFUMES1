//funcion para mostrar los perfumes con  filtros
function mostrarPerfumes(){
	//obtener el valor de la categoria
	const categoriaSeleccionada = document.getElementById("categoria").value;
	const cliente = document.getElementById("cliente").value;
	const cards = document.querySelectorAll(".card");
	//metodo para recorrer cada elemento de las tarjetas
	cards.forEach(card => {
		const categoria = card.getAttribute("data-categoria");// para recordar los atributos
		const precio = parseFloat(card.getAttribute("data-precio"));
		const stock = parseInt(card.getAttribute("data-stock"));
		
		//mostrar u ocultar segun la categoria 
		if(categoriaSeleccionada === "todos" || categoria === categoriaSeleccionada) {
		  card.style.display = "block";
			// aplicar el descuento si es premium
			let precioFinal = precio;
			
			if(cliente === "premium"){
				preciofinal = precio * 0.9; //10% descuento
			}
			// mostrar el precio actualizado
			
			card.querySelector(".precio").textContent =`Precio: $${precioFinal.toFixed(2)};`
			//mostrar mensaje de stock
			actualizarStockInfo(card, stock)
		}
		else
			{
				card.style.display = "none";
			}
	});
}

//funcion para actualizar el mensaje y estilo del estock en la tarjeta

function actualizarStockInfo(card, stock){
	const stockInfo = card.querySelector(".stock-Info");
	
	//verificar si el stock esta en cero 
	
	if(stock === 0){
		stockInfo.textContent = "AGOTADO";
		stockInfo.classList.add("stock-bajo");
		stock.style.color = "red";
	}
	else if(stock <= 3){
		stockInfo.textContent = "¡POCAS UNIDAES!";
		stockInfo.classList.add("stock-bajo");
		stock.style.color = "orange";
	}
	
	else
		{
		stockInfo.textContent = "STOCK LLENO";
		stockInfo.classList.add("stock-bajo");
		stock.style.color = "green";	
		}
}

//funcion para cambiar el stock con los botones + y -

function cambiarStock(boton, cambio){
	//encontar la tarjeta (card) que contiene el boton
	const card = boton.closest(".card");
	let stock = parseInt(card.getAttribute("data-stock"));
	//cambiar el stock con + -
	
	stock += cambio;
	
	//evitar que el stock sea menor a cero
	if (stock < 0) stock = 0;
	//guardar el nuevo stock 
	card.setAttribute("data-stock",stock);
	//volver a mostrar perfumes con filtros actuales
	
	mostrarPerfumes();
}
window.onoload = mostrarPerfumes;
