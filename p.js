
function calcAvg(){
    let reaction = Number(document.querySelector(".reactionScore").value)
    let memory = Number(document.querySelector(".memoryScore").value)
    let verbal = Number(document.querySelector(".verbalScore").value)
    let visual = Number(document.querySelector(".visualScore").value)

    let total = reaction + memory + verbal + visual
    let avg = total/4
    document.querySelector(".score").innerHTML = avg.toFixed(1)

    if(avg >=80){
        document.querySelector(".status").innerHTML = "Excellent"
        document.querySelector(".leftCard").style.background = "#00bd91"
        document.querySelector(".circle").style.background = "#1d7c66"
    }else if(avg >=60){
        document.querySelector(".status").innerHTML = "Great"
        document.querySelector(".leftCard").style.background = "#6c63ff"
        document.querySelector(".circle").style.background = "#4039c4"
    }else{
        document.querySelector(".status").innerHTML = "poor"
        document.querySelector(".leftCard").style.background = "#ff5757"
        document.querySelector(".circle").style.background = "#d12525"
    }
}
document.querySelector(".calc").addEventListener("click", calcAvg)