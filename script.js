const display =()=>
{
    let principal = Number(document.getElementById("principal").value);
    let rate = Number(document.getElementById("rate").value);
    let time = Number(document.getElementById("time").value);
    let result = document.getElementById("result");

    let simpleInterest = (principal*rate*time)/100;
    result.innerHTML = `Simple Interest: ₹${simpleInterest}`;
}