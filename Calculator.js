let inp=document.getElementById("inp")
function fun( val){
    inp.value+=val

}
function res(){
    inp.value=eval(inp.value)
}
function clr(){
    inp.value=""
}