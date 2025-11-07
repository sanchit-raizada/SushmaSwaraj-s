


export function initFontIncrease() {

    let currentSize = 16;
    const html = document.documentElement;

    const increaseBtn = document.querySelector('#increase')
    const decreaseBtn = document.querySelector('#decrease')



    function increaseFont() {
        currentSize += 2;
        html.style.fontSize = currentSize + "px";
    }

    function decreaseFont() {
        if (currentSize > 10) {
            currentSize -= 2;
            html.style.fontSize = currentSize + "px";
        }
    }

    function resetFont() {
        currentSize = 16;
        html.style.fontSize = currentSize + "px";
    }



    increaseBtn.addEventListener('click',increaseBtn)
    decreaseBtn.addEventListener('click',decreaseBtn)
}
