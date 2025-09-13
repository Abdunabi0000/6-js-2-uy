
const box1__button  = document.querySelectorAll("button");
for (let i = 0; i < box1__button.length; i++) {
    box1__button[i].addEventListener("click", ()=>{
        const orderNum = + prompt("nechta buyurtma berasiz");
        const overallsum = orderNum *4500;
        const conf = confirm(`siz ${orderNum} ta buyurtma berdingiz, jami ${overallsum} so'm to'laysiz`);
        if (conf) {
            alert("buyurtmangiz qabul qilindi");
        } else {
            alert("buyurtmangiz bekor qilindi");
        }
    });
}
