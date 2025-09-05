function kiemTraSo(number){
    if(Number.isNaN(number)){
        console.log("Đây không phải là một số hợp lệ.");
    }else if(!Number.isInteger(number)){
        console.log("Đây không phải là một số nguyên.");
    }else{
        if (number % 2 === 0) {
            console.log("Số này là số chẵn.");
        }else {
            console.log("Số này là số lẻ.");
        }
    } 
};
let userInput = prompt("Nhập một số nguyên:");
kiemTraSo(parseInt(userInput));