
const text = "Wellcome to my Website.";

const wellcomeMessege = document.getElementById('wellcome-messege');

let index = 0;
let isdeleting = false;

const typeEffect = () => {
    if (!isdeleting && index <= text.length) {
        wellcomeMessege.textContent = text.substring(0, index);
        index++;
    }
    else if(isdeleting && index >= 0){
        wellcomeMessege.textContent = text.substring(0, index);
        index--;
    }


    if (index > text.length) {
        isdeleting = true;
    }
    else if(index < 0){
        isdeleting = false;
    }


    setTimeout(typeEffect, 100);
}

typeEffect();
