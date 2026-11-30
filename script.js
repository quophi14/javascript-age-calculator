const userInput = document.getElementById("date");
userInput.max = new Date().toISOString().split('T')[0];

const result = document.getElementById("result");




function calculateAge(){
    
    if (!userInput.value){
        result.textContent = "Please select your date of birth.";
        result.style.color = "red";
        return;
    }
    const birthDate = new Date(userInput.value);
    const birthDay1 = birthDate.getDate();
    const birthMonth1 = birthDate.getMonth() + 1 // Months index starts from 0
    const birthYear1 = birthDate.getFullYear();

    const today = new Date();
    const birthDay2 = today.getDate();
    const birthMonth2 = today.getMonth() + 1;
    const birthYear2 = today.getFullYear();

    let year_3, month_3, day_3;
    year_3 = birthYear2 - birthYear1;
    
    

    if (birthMonth2 >= birthMonth1){

        month_3 = birthMonth2 - birthMonth1;
    } else {
        year_3--;
        month_3 = 12 + birthMonth2 - birthMonth1;
    }

    if (birthDay2 >= birthDay1){
        day_3 = birthDay2 - birthDay1;
    }else {
        month_3--;
        day_3 = getDaysInMonth(birthYear2, birthMonth2 - 1) + birthDay2 - birthDay1;
    }

    if (month_3 < 0){
        month_3 = 11;
        year_3--;
    }

    result.innerHTML = `You are <span>${year_3}</span> years, <span>${month_3}</span> months and <span>${day_3}</span> days old`;
    result.style.color = "white";

}

function getDaysInMonth(year, month){
    return new Date(year, month, 0).getDate();

}