document.getElementById("ekleButton").addEventListener("click",ekleItem,);

function ekleItem() {
    const itemInput = document.getElementById("İtemInput")
    const itemValue  = itemInput.value.trim();
    console.log(itemValue)

    if (itemValue === '') {
        alert("Lütfen Ürün Giriniz")
        return;
    }

    const li  =document.createElement("li");
    li.textContent = itemValue ;


    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Sil";
    deleteButton.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(deleteButton);
    document.getElementById("shoppingList").appendChild(li);

    itemInput.value = "";
}
